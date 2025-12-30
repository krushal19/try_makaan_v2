const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const path = require('path');

const config = require('./config/config');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const propertyRoutes = require('./routes/properties');
const agreementRoutes = require('./routes/agreements');
const feedbackRoutes = require('./routes/feedback');
const adminRoutes = require('./routes/admin');

const app = express();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: {
    error: 'Too many requests from this IP, please try again later.',
    retryAfter: Math.ceil(config.rateLimit.windowMs / 1000)
  },
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/', limiter);

// Compression middleware
app.use(compression());

// Logging middleware
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    currency: config.currency.currencySymbol,
    version: '1.0.0'
  });
});

// API Documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'Real Estate API Documentation',
    version: '1.0.0',
    description: 'RESTful API for Real Estate Application with Indian Rupee (₹) support',
    currency: {
      symbol: config.currency.currencySymbol,
      code: config.currency.defaultCurrency
    },
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register new customer/seller',
        'POST /api/auth/login': 'Login user',
        'POST /api/auth/logout': 'Logout user',
        'GET /api/auth/me': 'Get current user profile',
        'PUT /api/auth/profile': 'Update user profile'
      },
      users: {
        'GET /api/users': 'Get all users (admin only)',
        'GET /api/users/:id': 'Get user by ID',
        'PUT /api/users/:id': 'Update user',
        'DELETE /api/users/:id': 'Delete user (admin only)'
      },
      properties: {
        'GET /api/properties': 'Get all properties with filters',
        'GET /api/properties/:id': 'Get property by ID',
        'POST /api/properties': 'Create new property (seller only)',
        'PUT /api/properties/:id': 'Update property (seller only)',
        'DELETE /api/properties/:id': 'Delete property (seller only)'
      },
      agreements: {
        'GET /api/agreements': 'Get user agreements',
        'GET /api/agreements/:id': 'Get agreement by ID',
        'POST /api/agreements': 'Create new agreement',
        'PUT /api/agreements/:id': 'Update agreement',
        'DELETE /api/agreements/:id': 'Delete agreement'
      },
      feedback: {
        'GET /api/feedback': 'Get user feedback',
        'GET /api/feedback/:id': 'Get feedback by ID',
        'POST /api/feedback': 'Submit new feedback',
        'PUT /api/feedback/:id': 'Update feedback',
        'DELETE /api/feedback/:id': 'Delete feedback'
      },
      admin: {
        'POST /api/admin/login': 'Admin login',
        'GET /api/admin/dashboard': 'Admin dashboard stats',
        'GET /api/admin/sellers/pending': 'Get pending seller approvals',
        'PUT /api/admin/sellers/:id/approve': 'Approve seller',
        'PUT /api/admin/sellers/:id/reject': 'Reject seller'
      }
    }
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/agreements', agreementRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admin', adminRoutes);

// 404 handler
app.use(notFound);

// Error handling middleware
app.use(errorHandler);

module.exports = app;