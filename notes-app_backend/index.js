const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();

const session = require('express-session');
const MongoStore = require('connect-mongo');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');


app.use(express.json());

// 1. Basic security headers
app.use(helmet());

// 2. CORS configuration (adjust origin to your frontend URL)
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true //
}));

app.use(cookieParser());

const config = require("./config/config.json");
app.use(session({
  secret: [
    process.env.SESSION_SECRET,
    process.env.SESSION_SECRET_OLD // For graceful rotation
  ], // Secret key to sign session ID
  resave: false, // Don't save session if unmodified
  saveUninitialized: false, // Don't create session until something stored
  store: MongoStore.create({
    mongoUrl: config.connectionString, // Your MongoDB connection
    collectionName: 'sessions', // Collection to store sessions
    ttl: 24 * 60 * 60 // Session TTL (1 day in seconds)
  }),
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 1 day in milliseconds
    secure: true, // HTTPS only in production
    httpOnly: true, // Prevent client-side JS from reading cookie
    sameSite: 'lax' // CSRF protection
  }
}));

const mongoose = require("mongoose");

mongoose.connect(config.connectionString);

const userRoutes = require("./src/user_routes")
const noteRoutes = require("./src/notes_routes")


// 4. Rate limiting for authentication routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 requests per window
  message: 'Too many requests, please try again later'
});



app.use('/api/user', userRoutes);
app.use('/api/note', noteRoutes);
app.use('/api/user/register', authLimiter);
app.use('/api/user/login', authLimiter);
app.use('/api/user/refresh-token', authLimiter);
app.listen(3000);

module.exports = app;
