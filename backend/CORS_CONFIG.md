# CORS Configuration Guide

## Overview
This project uses environment variables to manage CORS (Cross-Origin Resource Sharing) configuration, making it flexible for different deployment environments.

## Configuration

### Environment Variable
The CORS configuration is controlled by the `CORS_ORIGIN` environment variable in your `.env` file.

### Local Development
For local development, use:
```env
CORS_ORIGIN=http://localhost:3000
```

### Production - Single Origin
For production with a single frontend domain:
```env
CORS_ORIGIN=https://your-frontend-domain.com
```

### Production - Multiple Origins
To allow multiple frontend domains (e.g., main domain and www subdomain):
```env
CORS_ORIGIN=https://your-frontend-domain.com,https://www.your-frontend-domain.com,https://app.your-domain.com
```

### Allow All Origins (Development Only)
**⚠️ NOT RECOMMENDED FOR PRODUCTION**

To allow all origins during development/testing:
```env
CORS_ORIGIN=*
```

## Features

### Current CORS Settings
- ✅ **Dynamic Origins**: Supports comma-separated list of allowed origins
- ✅ **Credentials**: Enabled (`credentials: true`) for cookie/auth support
- ✅ **Methods**: GET, POST, PUT, DELETE, OPTIONS
- ✅ **Headers**: Content-Type, Authorization
- ✅ **No-Origin Requests**: Allows requests without origin (Postman, mobile apps)

### Security Features
- Validates incoming origins against allowed list
- Logs blocked CORS requests for debugging
- Rejects unauthorized origins with error

## Testing CORS

### Using curl
```bash
# Test with allowed origin
curl -H "Origin: http://localhost:3000" \
     -H "Access-Control-Request-Method: GET" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS http://localhost:5001/auth/login

# Test with unauthorized origin (should be blocked)
curl -H "Origin: http://malicious-site.com" \
     -H "Access-Control-Request-Method: GET" \
     -X OPTIONS http://localhost:5001/auth/login
```

### Using Browser Console
```javascript
// This will work if origin is allowed
fetch('http://localhost:5001/auth/login', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@example.com', password: 'test' })
})
```

## Troubleshooting

### CORS Error: "No 'Access-Control-Allow-Origin' header"
**Solution**: Add your frontend URL to `CORS_ORIGIN` in `.env`

### CORS Working Locally but Not in Production
**Solution**: 
1. Ensure production `.env` has correct frontend URL
2. Check if frontend URL includes protocol (https://)
3. Verify there are no trailing slashes in URLs

### Multiple Domains Not Working
**Solution**: 
1. Make sure origins are comma-separated without spaces (or spaces will be trimmed)
2. Each origin should be complete: `https://domain.com` not `domain.com`

### Postman Requests Blocked
**Solution**: The current config allows no-origin requests, so this should work. If blocked, set `CORS_ORIGIN=*` temporarily.

## Examples

### Example 1: Development Setup
```env
# .env file
CORS_ORIGIN=http://localhost:3000
```

### Example 2: Production with Main + WWW
```env
# .env file
CORS_ORIGIN=https://expense-manager.com,https://www.expense-manager.com
```

### Example 3: Multi-Environment
```env
# .env file
CORS_ORIGIN=https://app.expense-manager.com,https://staging.expense-manager.com,https://expense-manager.vercel.app
```

## Best Practices

1. **Never use `*` in production** - Always specify exact origins
2. **Use HTTPS in production** - Never allow HTTP origins in production
3. **Keep origins minimal** - Only add origins you actually use
4. **Monitor logs** - Check for blocked CORS requests in server logs
5. **Test thoroughly** - Test CORS with actual frontend before deploying

## Additional Resources
- [MDN CORS Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [Express CORS Package](https://www.npmjs.com/package/cors)
