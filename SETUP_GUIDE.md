# Expense Manager - Setup Guide

## Quick Setup

### 1. Backend Setup

```bash
cd backend
npm install
cp env.sample .env
```

Edit the `.env` file with your actual values:
```env
URL=mongodb://localhost:27017/expense-manager
SECRET=your_strong_secret_key_here
GEMINI_API_KEY=your_gemini_api_key
PORT=5001
CORS_ORIGIN=http://localhost:3000
```

Start the backend:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp env.sample .env
```

Edit the `.env` file:
```env
REACT_APP_BACKEND_BASE_URL=http://localhost:5001
```

Start the frontend:
```bash
npm start
```

## Production Deployment

### Backend (.env for production)
```env
URL=mongodb+srv://username:password@cluster.mongodb.net/expense-manager
SECRET=your_production_secret_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5001
CORS_ORIGIN=https://your-frontend-domain.com,https://www.your-frontend-domain.com
```

### Frontend (.env for production)
```env
REACT_APP_BACKEND_BASE_URL=https://your-backend-domain.com
```

## CORS Configuration

For detailed CORS configuration options, see `backend/CORS_CONFIG.md`

### Common CORS Scenarios

**Local Development:**
```env
CORS_ORIGIN=http://localhost:3000
```

**Production with Multiple Domains:**
```env
CORS_ORIGIN=https://app.example.com,https://example.com,https://www.example.com
```

**Allowing All Origins (Development Only):**
```env
CORS_ORIGIN=*
```

⚠️ **Never use `*` in production!**

## Environment Variables Reference

### Backend Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `URL` | Yes | - | MongoDB connection string |
| `SECRET` | Yes | - | JWT secret key for authentication |
| `GEMINI_API_KEY` | Yes* | - | Google Gemini API key for receipt processing |
| `PORT` | No | 5001 | Server port |
| `CORS_ORIGIN` | No | `http://localhost:3000` | Comma-separated list of allowed origins |

*Required for receipt processing feature

### Frontend Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `REACT_APP_BACKEND_BASE_URL` | Yes | - | Backend API base URL |

## Troubleshooting

### CORS Issues
- Check that frontend URL is in `CORS_ORIGIN`
- Ensure no trailing slashes in URLs
- Verify protocol matches (http vs https)
- See `backend/CORS_CONFIG.md` for detailed troubleshooting

### Connection Issues
- Verify MongoDB is running (if using local MongoDB)
- Check MongoDB connection string format
- Ensure backend is running before starting frontend
- Check if ports 3000 and 5001 are available

### Receipt Processing Not Working
- Verify `GEMINI_API_KEY` is set in backend `.env`
- Check API key is valid at https://makersuite.google.com/app/apikey
- Ensure you have credits/quota available for Gemini API

## Security Notes

1. **Never commit `.env` files** - They are in `.gitignore`
2. **Use strong SECRET keys** - Generate random strings for production
3. **Restrict CORS origins** - Only allow your actual frontend domains
4. **Use HTTPS in production** - Never use HTTP for production APIs
5. **Keep dependencies updated** - Regularly update npm packages

## Getting API Keys

### MongoDB Atlas (Free Tier Available)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create an account and cluster
3. Get your connection string

### Google Gemini API (Free Tier Available)
1. Go to https://makersuite.google.com/app/apikey
2. Create a new API key
3. Copy the key to your `.env` file

## Support

For issues or questions:
- Check `backend/CORS_CONFIG.md` for CORS issues
- Review this guide for setup issues
- Check the main `README.md` for project documentation
