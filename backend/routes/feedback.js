const express = require('express');
const router = express.Router();

const storageService = require('../services/storageService');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { validate, feedbackSchema } = require('../middleware/validation');

// @route   GET /api/feedback
// @desc    Get user's feedback
// @access  Private
router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    let filter = null;

    // Filter based on user role
    if (req.user.role === 'customer') {
      filter = (feedback) => feedback.customerId === req.user.id;
    } else if (req.user.role === 'seller') {
      filter = (feedback) => feedback.sellerId === req.user.id;
    } else if (req.user.role === 'admin') {
      // Admin can see all feedback
      filter = null;
    }

    const result = await storageService.paginate('feedback', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/feedback/:id
// @desc    Get feedback by ID
// @access  Private
router.get('/:id', authenticateToken, async (req, res, next) => {
  try {
    const feedback = await storageService.getById('feedback', req.params.id);
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: 'Feedback not found',
        message: 'The requested feedback does not exist'
      });
    }

    // Check if user has access to this feedback
    const hasAccess = req.user.role === 'admin' || 
                     feedback.customerId === req.user.id || 
                     feedback.sellerId === req.user.id;

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You do not have permission to view this feedback'
      });
    }

    res.json({
      success: true,
      data: { feedback }
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/feedback
// @desc    Submit new feedback
// @access  Private (Customer only)
router.post('/', authenticateToken, requireRole('customer'), validate(feedbackSchema), async (req, res, next) => {
  try {
    const { propertyId, sellerId, rating, title, comment } = req.body;

    // Verify property exists
    const property = await storageService.getById('properties', propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Property not found',
        message: 'The specified property does not exist'
      });
    }

    // Verify seller exists and owns the property
    const seller = await storageService.getById('users', sellerId);
    if (!seller || seller.role !== 'seller' || property.sellerId !== sellerId) {
      return res.status(400).json({
        success: false,
        error: 'Invalid seller',
        message: 'The specified seller does not own this property'
      });
    }

    // Check if customer has already given feedback for this property
    const existingFeedback = await storageService.findOne('feedback', {
      customerId: req.user.id,
      propertyId
    });

    if (existingFeedback) {
      return res.status(409).json({
        success: false,
        error: 'Feedback already exists',
        message: 'You have already provided feedback for this property'
      });
    }

    // Verify customer has interacted with this property (viewed, favorited, or rented)
    const customerInteraction = await storageService.findOne('customer_properties', {
      customerId: req.user.id,
      propertyId
    });

    const customerAgreement = await storageService.findOne('agreements', {
      customerId: req.user.id,
      propertyId
    });

    if (!customerInteraction && !customerAgreement) {
      return res.status(400).json({
        success: false,
        error: 'No interaction found',
        message: 'You can only provide feedback for properties you have viewed or rented'
      });
    }

    const feedbackData = {
      propertyId,
      property,
      customerId: req.user.id,
      sellerId,
      rating,
      title,
      comment
    };

    const feedback = await storageService.create('feedback', feedbackData);

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: { feedback }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/feedback/:id
// @desc    Update feedback
// @access  Private (Customer who created it)
router.put('/:id', authenticateToken, async (req, res, next) => {
  try {
    const feedback = await storageService.getById('feedback', req.params.id);
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: 'Feedback not found',
        message: 'The requested feedback does not exist'
      });
    }

    // Check if user owns this feedback
    if (feedback.customerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only update your own feedback'
      });
    }

    // Don't allow updating certain fields
    const { propertyId, customerId, sellerId, createdAt, response, ...updates } = req.body;

    // Validate rating if provided
    if (updates.rating && (updates.rating < 1 || updates.rating > 5)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid rating',
        message: 'Rating must be between 1 and 5'
      });
    }

    const updatedFeedback = await storageService.update('feedback', req.params.id, updates);

    res.json({
      success: true,
      message: 'Feedback updated successfully',
      data: { feedback: updatedFeedback }
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/feedback/:id
// @desc    Delete feedback
// @access  Private (Customer who created it or Admin)
router.delete('/:id', authenticateToken, async (req, res, next) => {
  try {
    const feedback = await storageService.getById('feedback', req.params.id);
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: 'Feedback not found',
        message: 'The requested feedback does not exist'
      });
    }

    // Check if user can delete this feedback
    const canDelete = req.user.role === 'admin' || feedback.customerId === req.user.id;

    if (!canDelete) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only delete your own feedback'
      });
    }

    await storageService.delete('feedback', req.params.id);

    res.json({
      success: true,
      message: 'Feedback deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/feedback/:id/respond
// @desc    Respond to feedback (Seller or Admin)
// @access  Private (Seller who owns the property or Admin)
router.post('/:id/respond', authenticateToken, async (req, res, next) => {
  try {
    const feedback = await storageService.getById('feedback', req.params.id);
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        error: 'Feedback not found',
        message: 'The requested feedback does not exist'
      });
    }

    // Check if user can respond to this feedback
    const canRespond = req.user.role === 'admin' || 
                      (req.user.role === 'seller' && feedback.sellerId === req.user.id);

    if (!canRespond) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only respond to feedback for your own properties'
      });
    }

    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Response message required',
        message: 'Please provide a response message'
      });
    }

    if (message.length > 500) {
      return res.status(400).json({
        success: false,
        error: 'Message too long',
        message: 'Response message cannot exceed 500 characters'
      });
    }

    const response = {
      message: message.trim(),
      respondedAt: new Date().toISOString(),
      respondedBy: req.user.id,
      responderName: `${req.user.firstName} ${req.user.lastName}`,
      responderRole: req.user.role
    };

    const updatedFeedback = await storageService.update('feedback', req.params.id, {
      response
    });

    res.json({
      success: true,
      message: 'Response added successfully',
      data: { feedback: updatedFeedback }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/feedback/property/:propertyId
// @desc    Get feedback for a specific property
// @access  Public
router.get('/property/:propertyId', async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = (feedback) => feedback.propertyId === req.params.propertyId;

    const result = await storageService.paginate('feedback', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Calculate average rating
    const allFeedback = await storageService.find('feedback', { propertyId: req.params.propertyId });
    const averageRating = allFeedback.length > 0 
      ? allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length 
      : 0;

    const ratingDistribution = {
      5: allFeedback.filter(f => f.rating === 5).length,
      4: allFeedback.filter(f => f.rating === 4).length,
      3: allFeedback.filter(f => f.rating === 3).length,
      2: allFeedback.filter(f => f.rating === 2).length,
      1: allFeedback.filter(f => f.rating === 1).length
    };

    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination,
      statistics: {
        totalReviews: allFeedback.length,
        averageRating: Math.round(averageRating * 10) / 10,
        ratingDistribution
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/feedback/seller/:sellerId
// @desc    Get feedback for a specific seller
// @access  Public
router.get('/seller/:sellerId', async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = (feedback) => feedback.sellerId === req.params.sellerId;

    const result = await storageService.paginate('feedback', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Calculate average rating for seller
    const allFeedback = await storageService.find('feedback', { sellerId: req.params.sellerId });
    const averageRating = allFeedback.length > 0 
      ? allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length 
      : 0;

    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination,
      statistics: {
        totalReviews: allFeedback.length,
        averageRating: Math.round(averageRating * 10) / 10
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;