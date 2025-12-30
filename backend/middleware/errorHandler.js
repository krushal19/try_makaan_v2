const config = require('../config/config');

const errorHandler = (err, req, res, next) => {
  console.error('Error occurred:', {
    message: err.message,
    stack: config.nodeEnv === 'development' ? err.stack : undefined,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  // Default error response
  let error = {
    error: 'Internal Server Error',
    message: 'Something went wrong on our end',
    timestamp: new Date().toISOString()
  };

  let statusCode = 500;

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    error = {
      error: 'Validation Error',
      message: err.message,
      details: err.details || []
    };
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
    error = {
      error: 'Unauthorized',
      message: 'Authentication required'
    };
  } else if (err.name === 'ForbiddenError') {
    statusCode = 403;
    error = {
      error: 'Forbidden',
      message: 'Insufficient permissions'
    };
  } else if (err.name === 'NotFoundError') {
    statusCode = 404;
    error = {
      error: 'Not Found',
      message: err.message || 'Resource not found'
    };
  } else if (err.name === 'ConflictError') {
    statusCode = 409;
    error = {
      error: 'Conflict',
      message: err.message || 'Resource already exists'
    };
  } else if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 413;
    error = {
      error: 'File Too Large',
      message: 'Uploaded file exceeds the maximum allowed size'
    };
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    error = {
      error: 'Invalid JSON',
      message: 'Request body contains invalid JSON'
    };
  }

  // Include stack trace in development
  if (config.nodeEnv === 'development') {
    error.stack = err.stack;
  }

  // Include request ID if available
  if (req.id) {
    error.requestId = req.id;
  }

  res.status(statusCode).json(error);
};

module.exports = errorHandler;