require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const { connectDB, disconnectDB } = require('./config/db');
const { autoSeedIfEmpty } = require('./config/autoSeed');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const itemRoutes = require('./routes/itemRoutes');
const claimRoutes = require('./routes/claimRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Security & Parsing Middleware
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve user uploads
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Serve public static frontend
app.use(express.static(path.join(__dirname, '..', 'public')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/claims', claimRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Campus Lost & Found API',
  });
});

// HTML Page Route Helpers for clean URL navigation
app.get('/browse', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'browse.html'));
});

app.get('/item', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'item.html'));
});

app.get('/report', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'report.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'login.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'dashboard.html'));
});

app.get('/profile', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'profile.html'));
});

// Fallback to index.html for root or SPA fallback
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join('. '),
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'A duplicate entry already exists for this unique field.',
    });
  }

  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'The uploaded file is too large. Maximum size is 5 MB.',
      });
    }
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: err.message || 'An unexpected internal server error occurred.',
  });
});

// Start server after connecting to database (with fallback for pure static demo)
let server;
const startServer = async () => {
  try {
    await connectDB();
    await autoSeedIfEmpty();
  } catch (err) {
    console.warn('[Database] Notice: Running in static frontend demo mode. All client data managed via localStorage.');
  }

  server = app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`  Campus Lost & Found Server running at:`);
    console.log(`  http://localhost:${PORT}`);
    console.log(`======================================================\n`);
  });
};

startServer();

// Graceful shutdown
const shutdown = async () => {
  console.log('\nShutting down server gracefully...');
  if (server) {
    server.close(async () => {
      await disconnectDB();
      console.log('MongoDB disconnected and HTTP server closed.');
      process.exit(0);
    });
  }
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

module.exports = app;
