const express = require('express');
const router = express.Router();

const storageService = require('../services/storageService');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { validate, agreementSchema } = require('../middleware/validation');

// @route   GET /api/agreements
// @desc    Get user's agreements
// @access  Private
router.get('/', authenticateToken, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    let filter = null;

    // Filter based on user role
    if (req.user.role === 'customer') {
      filter = (agreement) => {
        if (agreement.customerId !== req.user.id) return false;
        if (status && agreement.status !== status) return false;
        return true;
      };
    } else if (req.user.role === 'seller') {
      filter = (agreement) => {
        if (agreement.sellerId !== req.user.id) return false;
        if (status && agreement.status !== status) return false;
        return true;
      };
    } else if (req.user.role === 'admin') {
      filter = (agreement) => {
        if (status && agreement.status !== status) return false;
        return true;
      };
    }

    const result = await storageService.paginate('agreements', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Add formatted currency fields
    result.data = result.data.map(agreement => ({
      ...agreement,
      monthlyRentFormatted: `₹${agreement.monthlyRent.toLocaleString('en-IN')}/month`,
      securityDepositFormatted: `₹${agreement.securityDeposit.toLocaleString('en-IN')}`
    }));

    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/agreements/:id
// @desc    Get agreement by ID
// @access  Private
router.get('/:id', authenticateToken, async (req, res, next) => {
  try {
    const agreement = await storageService.getById('agreements', req.params.id);
    
    if (!agreement) {
      return res.status(404).json({
        success: false,
        error: 'Agreement not found',
        message: 'The requested agreement does not exist'
      });
    }

    // Check if user has access to this agreement
    const hasAccess = req.user.role === 'admin' || 
                     agreement.customerId === req.user.id || 
                     agreement.sellerId === req.user.id;

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You do not have permission to view this agreement'
      });
    }

    // Add formatted currency fields
    const agreementWithCurrency = {
      ...agreement,
      monthlyRentFormatted: `₹${agreement.monthlyRent.toLocaleString('en-IN')}/month`,
      securityDepositFormatted: `₹${agreement.securityDeposit.toLocaleString('en-IN')}`
    };

    res.json({
      success: true,
      data: { agreement: agreementWithCurrency }
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/agreements
// @desc    Create new agreement
// @access  Private (Customer only)
router.post('/', authenticateToken, requireRole('customer'), validate(agreementSchema), async (req, res, next) => {
  try {
    const { propertyId, sellerId, startDate, endDate, monthlyRent, securityDeposit, agreementDocument } = req.body;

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

    // Check if property is available for rent
    if (property.status !== 'for_rent' && property.status !== 'for_sale') {
      return res.status(400).json({
        success: false,
        error: 'Property not available',
        message: 'This property is not available for rent'
      });
    }

    // Check for overlapping agreements
    const existingAgreements = await storageService.find('agreements', {
      propertyId,
      status: 'active'
    });

    const newStartDate = new Date(startDate);
    const newEndDate = new Date(endDate);

    const hasOverlap = existingAgreements.some(agreement => {
      const existingStart = new Date(agreement.startDate);
      const existingEnd = new Date(agreement.endDate);
      
      return (newStartDate <= existingEnd && newEndDate >= existingStart);
    });

    if (hasOverlap) {
      return res.status(409).json({
        success: false,
        error: 'Date conflict',
        message: 'The property is already rented during the specified period'
      });
    }

    const agreementData = {
      propertyId,
      property,
      customerId: req.user.id,
      sellerId,
      startDate: newStartDate.toISOString(),
      endDate: newEndDate.toISOString(),
      monthlyRent,
      securityDeposit,
      status: 'active',
      currency: 'INR',
      currencySymbol: '₹',
      agreementDocument: agreementDocument || null
    };

    const agreement = await storageService.create('agreements', agreementData);

    // Update property status if needed
    if (property.status === 'for_rent') {
      await storageService.update('properties', propertyId, {
        status: 'rented'
      });
    }

    // Add formatted currency fields
    const agreementWithCurrency = {
      ...agreement,
      monthlyRentFormatted: `₹${agreement.monthlyRent.toLocaleString('en-IN')}/month`,
      securityDepositFormatted: `₹${agreement.securityDeposit.toLocaleString('en-IN')}`
    };

    res.status(201).json({
      success: true,
      message: 'Agreement created successfully',
      data: { agreement: agreementWithCurrency }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/agreements/:id
// @desc    Update agreement
// @access  Private (Customer or Seller involved in agreement)
router.put('/:id', authenticateToken, async (req, res, next) => {
  try {
    const agreement = await storageService.getById('agreements', req.params.id);
    
    if (!agreement) {
      return res.status(404).json({
        success: false,
        error: 'Agreement not found',
        message: 'The requested agreement does not exist'
      });
    }

    // Check if user has permission to update this agreement
    const canUpdate = req.user.role === 'admin' || 
                     agreement.customerId === req.user.id || 
                     agreement.sellerId === req.user.id;

    if (!canUpdate) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You do not have permission to update this agreement'
      });
    }

    // Don't allow updating certain fields
    const { propertyId, customerId, sellerId, createdAt, ...updates } = req.body;

    const updatedAgreement = await storageService.update('agreements', req.params.id, updates);

    // Add formatted currency fields
    const agreementWithCurrency = {
      ...updatedAgreement,
      monthlyRentFormatted: `₹${updatedAgreement.monthlyRent.toLocaleString('en-IN')}/month`,
      securityDepositFormatted: `₹${updatedAgreement.securityDeposit.toLocaleString('en-IN')}`
    };

    res.json({
      success: true,
      message: 'Agreement updated successfully',
      data: { agreement: agreementWithCurrency }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/agreements/:id/terminate
// @desc    Terminate agreement
// @access  Private (Customer or Seller involved in agreement)
router.put('/:id/terminate', authenticateToken, async (req, res, next) => {
  try {
    const agreement = await storageService.getById('agreements', req.params.id);
    
    if (!agreement) {
      return res.status(404).json({
        success: false,
        error: 'Agreement not found',
        message: 'The requested agreement does not exist'
      });
    }

    // Check if user has permission to terminate this agreement
    const canTerminate = req.user.role === 'admin' || 
                        agreement.customerId === req.user.id || 
                        agreement.sellerId === req.user.id;

    if (!canTerminate) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You do not have permission to terminate this agreement'
      });
    }

    if (agreement.status !== 'active') {
      return res.status(400).json({
        success: false,
        error: 'Invalid operation',
        message: 'Only active agreements can be terminated'
      });
    }

    const { terminationReason } = req.body;

    const updatedAgreement = await storageService.update('agreements', req.params.id, {
      status: 'terminated',
      terminationDate: new Date().toISOString(),
      terminationReason: terminationReason || 'No reason provided',
      terminatedBy: req.user.id
    });

    // Update property status back to available
    if (agreement.property) {
      await storageService.update('properties', agreement.propertyId, {
        status: 'for_rent'
      });
    }

    res.json({
      success: true,
      message: 'Agreement terminated successfully',
      data: { agreement: updatedAgreement }
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/agreements/:id
// @desc    Delete agreement
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, requireRole('admin'), async (req, res, next) => {
  try {
    const agreement = await storageService.getById('agreements', req.params.id);
    
    if (!agreement) {
      return res.status(404).json({
        success: false,
        error: 'Agreement not found',
        message: 'The requested agreement does not exist'
      });
    }

    await storageService.delete('agreements', req.params.id);

    res.json({
      success: true,
      message: 'Agreement deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/agreements/customer/active
// @desc    Get customer's active agreements
// @access  Private (Customer only)
router.get('/customer/active', authenticateToken, requireRole('customer'), async (req, res, next) => {
  try {
    const activeAgreements = await storageService.find('agreements', {
      customerId: req.user.id,
      status: 'active'
    });

    // Add formatted currency fields and calculate days remaining
    const agreementsWithDetails = activeAgreements.map(agreement => {
      const endDate = new Date(agreement.endDate);
      const today = new Date();
      const daysRemaining = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

      return {
        ...agreement,
        monthlyRentFormatted: `₹${agreement.monthlyRent.toLocaleString('en-IN')}/month`,
        securityDepositFormatted: `₹${agreement.securityDeposit.toLocaleString('en-IN')}`,
        daysRemaining: daysRemaining > 0 ? daysRemaining : 0,
        isExpiringSoon: daysRemaining <= 30 && daysRemaining > 0,
        isExpired: daysRemaining <= 0
      };
    });

    res.json({
      success: true,
      data: agreementsWithDetails
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/agreements/seller/active
// @desc    Get seller's active agreements
// @access  Private (Seller only)
router.get('/seller/active', authenticateToken, requireRole('seller'), async (req, res, next) => {
  try {
    const activeAgreements = await storageService.find('agreements', {
      sellerId: req.user.id,
      status: 'active'
    });

    // Add formatted currency fields
    const agreementsWithCurrency = activeAgreements.map(agreement => ({
      ...agreement,
      monthlyRentFormatted: `₹${agreement.monthlyRent.toLocaleString('en-IN')}/month`,
      securityDepositFormatted: `₹${agreement.securityDeposit.toLocaleString('en-IN')}`
    }));

    res.json({
      success: true,
      data: agreementsWithCurrency
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;