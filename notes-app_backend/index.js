const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const fs = require('fs');
const path = require('path');
const https=require('https');

const session = require('express-session');
const MongoStore = require('connect-mongo');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');


app.use(express.json());

// 1. Basic security headers
app.use(helmet());

// 2. CORS configuration (adjust origin to your frontend URL)
const allowedOrigins=["https://localhost:5173","http://localhost:5173"]
app.use(cors({
  origin:function (origin, callback) {
   
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }, // Your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true //
}));


const certPath = path.join(__dirname, '../cert');

// HTTPS server
const server = https.createServer({
  key: fs.readFileSync(path.join(certPath, 'backend-key.pem')),
  cert: fs.readFileSync(path.join(certPath, 'backend-cert.pem')),
  // For development only
  rejectUnauthorized: false
}, app);

app.use(cookieParser());

const config = require("./config/config.json");
app.use(session({
  secret: [
    process.env.SESSION_SECRET,
    process.env.SESSION_SECRET_OLD // For graceful rotation
  ], // Secret key to sign session ID
  resave: false,
  saveUninitialized: false, // Don't create session until something stored
  store: MongoStore.create({
    mongoUrl: config.connectionString, // Your MongoDB connection
    collectionName: 'sessions', // Collection to store sessions
    ttl: 24 * 60 * 60
  }),

  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 1 day in milliseconds
    secure: false, // HTTPS only in production
    // Prevent client-side JS from reading cookie
    httpOnly: true,
    path: '/api/',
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

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000
});


// Global error handler
app.use((err, req, res, next) => {
  // console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.use('/api/', globalLimiter);
app.use('/api/user', userRoutes);
app.use('/api/note', noteRoutes);
app.use('/api/user/register', authLimiter);
app.use('/api/user/login', authLimiter);
app.use('/api/user/refresh-token', authLimiter);

server.listen(3000, () => {
  // console.log('HTTPS Server running on https://localhost:3000');
});

module.exports = app;
