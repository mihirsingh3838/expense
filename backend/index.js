const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const passport = require('passport');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const cors = require('cors');

const SECRET = process.env.SECRET;
const URL = process.env.URL;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

if (!GEMINI_API_KEY) {
    console.warn('GEMINI_API_KEY not found in environment variables. Receipt processing will not work.');
}

const User = require('./models/UserSchema');
const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expense');
const incomeRoutes = require('./routes/income');
const receiptRoutes = require('./routes/receipts');

const app = express();
const PORT = process.env.PORT || 5001;

// Parse CORS origins from environment variable (comma-separated)
const allowedOrigins = CORS_ORIGIN.split(',').map(origin => origin.trim());

// CORS configuration
app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps, Postman, or same-origin)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes('*')) {
            callback(null, true);
        } else {
            console.warn(`CORS blocked request from origin: ${origin}`);
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());


app.get("/", (req, res) => {
    res.send('Hello world');
});

app.use('/auth', authRoutes);
app.use('/expense', expenseRoutes);
app.use('/income', incomeRoutes);
app.use('/receipts', receiptRoutes);

mongoose.connect(URL).then((x) => {
    console.log('Connected to the database');
}).catch((err) => {
    console.log(err);
    console.log('Error connecting to the database');
});

let opts = {};
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = SECRET;

passport.use(new JwtStrategy(opts, (jwt_payload, done) => {
    User.findOne({ _id: jwt_payload.identifier }).then(function (user) {
        if (user) {
            return done(null, user);
        } else {
            return done(null, false);
        }
    }).catch((err) => {
        return done(err, false);
    });
}));

app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
});
