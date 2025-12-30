const notFound = (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.originalUrl} not found`,
    timestamp: new Date().toISOString(),
    availableEndpoints: {
      auth: '/api/auth',
      users: '/api/users',
      properties: '/api/properties',
      agreements: '/api/agreements',
      feedback: '/api/feedback',
      admin: '/api/admin',
      docs: '/api/docs',
      health: '/health'
    }
  });
};

module.exports = notFound;