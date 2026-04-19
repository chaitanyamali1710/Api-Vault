const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Start server after DB connects so scheduler can read monitors
const startServer = async () => {
  await connectDB();

  // Initialize Express app
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // CORS
  app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
  }));

  // Routes
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/user', require('./routes/user'));
  app.use('/api/apis', require('./routes/apis'));
  app.use('/api/collections', require('./routes/collections'));
  app.use('/api/monitors', require('./routes/monitors'));

  // Health check
  app.get('/', (req, res) => {
    res.json({
      success: true,
      message: 'APIVault Backend Server is running! 🚀',
      timestamp: new Date().toISOString()
    });
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
  });

  // Error handler
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  });

  const PORT = process.env.PORT || 5000;
  const server = app.listen(PORT, async () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
    console.log(`📡 API Base: http://localhost:${PORT}`);
    // start monitors after server and db are ready
    try {
      const scheduler = require('./monitors/scheduler');
      if (scheduler && scheduler.startAll) scheduler.startAll();
    } catch (e) {
      console.error('Failed to start monitors:', e.message);
    }
  });
};

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
