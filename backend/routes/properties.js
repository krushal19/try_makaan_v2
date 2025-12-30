const express = require('express');
const router = express.Router();

const storageService = require('../services/storageService');
const { authenticateToken, requireRole, requireSellerApproval, optionalAuth } = require('../middleware/auth');
const { validate, propertySchema } = require('../middleware/validation');

// @route   GET /api/properties
// @desc    Get all properties with filters and pagination
// @access  Public
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      type,
      category,
      status,
      city,
      state,
      minPrice,
      maxPrice,
      minArea,
      maxArea,
      bedrooms,
      bathrooms,
      furnishingStatus,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      search
    } = req.query;

    // Build filter function
    let filter = null;
    
    if (type || category || status || city || state || minPrice || maxPrice || minArea || maxArea || bedrooms || bathrooms || furnishingStatus || search) {
      filter = (property) => {
        // Basic filters
        if (type && property.type !== type) return false;
        if (category && property.category !== category) return false;
        if (status && property.status !== status) return false;
        if (city && property.city.toLowerCase() !== city.toLowerCase()) return false;
        if (state && property.state.toLowerCase() !== state.toLowerCase()) return false;
        
        // Price range filter
        if (minPrice && property.price < parseInt(minPrice)) return false;
        if (maxPrice && property.price > parseInt(maxPrice)) return false;
        
        // Area range filter
        if (minArea && property.areaSize < parseInt(minArea)) return false;
        if (maxArea && property.areaSize > parseInt(maxArea)) return false;
        
        // Room filters
        if (bedrooms && property.bedrooms !== parseInt(bedrooms)) return false;
        if (bathrooms && property.bathrooms !== parseInt(bathrooms)) return false;
        
        // Furnishing status
        if (furnishingStatus && property.furnishingStatus !== furnishingStatus) return false;
        
        // Search filter
        if (search) {
          const searchLower = search.toLowerCase();
          const title = property.title.toLowerCase();
          const description = property.description.toLowerCase();
          const address = property.address.toLowerCase();
          const area = property.area.toLowerCase();
          
          if (!title.includes(searchLower) && 
              !description.includes(searchLower) && 
              !address.includes(searchLower) && 
              !area.includes(searchLower)) {
            return false;
          }
        }
        
        return true;
      };
    }

    const result = await storageService.paginate('properties', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Add currency symbol to all price fields
    result.data = result.data.map(property => ({
      ...property,
      priceFormatted: `₹${property.price.toLocaleString('en-IN')}`,
      rentAmountFormatted: property.rentAmount ? `₹${property.rentAmount.toLocaleString('en-IN')}/month` : null,
      securityDepositFormatted: property.securityDeposit ? `₹${property.securityDeposit.toLocaleString('en-IN')}` : null
    }));

    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination,
      filters: {
        type,
        category,
        status,
        city,
        state,
        priceRange: { min: minPrice, max: maxPrice },
        areaRange: { min: minArea, max: maxArea },
        bedrooms,
        bathrooms,
        furnishingStatus,
        search
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/properties/:id
// @desc    Get property by ID
// @access  Public
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const property = await storageService.getById('properties', req.params.id);
    
    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Property not found',
        message: 'The requested property does not exist'
      });
    }

    // Add formatted currency fields
    const propertyWithCurrency = {
      ...property,
      priceFormatted: `₹${property.price.toLocaleString('en-IN')}`,
      rentAmountFormatted: property.rentAmount ? `₹${property.rentAmount.toLocaleString('en-IN')}/month` : null,
      securityDepositFormatted: property.securityDeposit ? `₹${property.securityDeposit.toLocaleString('en-IN')}` : null,
      maintenanceChargesFormatted: property.maintenanceCharges ? `₹${property.maintenanceCharges.toLocaleString('en-IN')}/month` : null
    };

    // If user is logged in, track as viewed property
    if (req.user && req.user.role === 'customer') {
      try {
        // Add to customer's viewed properties
        const customerProperties = await storageService.getAll('customer_properties', 
          (cp) => cp.customerId === req.user.id && cp.propertyId === property.id
        );

        if (customerProperties.length === 0) {
          await storageService.create('customer_properties', {
            customerId: req.user.id,
            propertyId: property.id,
            property: property,
            addedAt: new Date().toISOString(),
            status: 'viewed'
          });
        } else {
          // Update viewed date
          await storageService.update('customer_properties', customerProperties[0].id, {
            addedAt: new Date().toISOString()
          });
        }
      } catch (error) {
        console.error('Error tracking viewed property:', error);
        // Don't fail the request if tracking fails
      }
    }

    res.json({
      success: true,
      data: { property: propertyWithCurrency }
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/properties
// @desc    Create new property
// @access  Private (Seller only)
router.post('/', authenticateToken, requireRole('seller'), requireSellerApproval, validate(propertySchema), async (req, res, next) => {
  try {
    const propertyData = {
      ...req.body,
      sellerId: req.user.id,
      currency: 'INR',
      currencySymbol: '₹',
      status: req.body.status || 'for_sale'
    };

    const property = await storageService.create('properties', propertyData);

    // Add formatted currency fields
    const propertyWithCurrency = {
      ...property,
      priceFormatted: `₹${property.price.toLocaleString('en-IN')}`,
      rentAmountFormatted: property.rentAmount ? `₹${property.rentAmount.toLocaleString('en-IN')}/month` : null
    };

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: { property: propertyWithCurrency }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/properties/:id
// @desc    Update property
// @access  Private (Seller only - own properties)
router.put('/:id', authenticateToken, requireRole('seller'), requireSellerApproval, validate(propertySchema), async (req, res, next) => {
  try {
    const property = await storageService.getById('properties', req.params.id);
    
    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Property not found',
        message: 'The requested property does not exist'
      });
    }

    // Check if user owns this property
    if (property.sellerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only update your own properties'
      });
    }

    // Don't allow changing sellerId or currency
    const { sellerId, currency, currencySymbol, ...updates } = req.body;

    const updatedProperty = await storageService.update('properties', req.params.id, updates);

    // Add formatted currency fields
    const propertyWithCurrency = {
      ...updatedProperty,
      priceFormatted: `₹${updatedProperty.price.toLocaleString('en-IN')}`,
      rentAmountFormatted: updatedProperty.rentAmount ? `₹${updatedProperty.rentAmount.toLocaleString('en-IN')}/month` : null
    };

    res.json({
      success: true,
      message: 'Property updated successfully',
      data: { property: propertyWithCurrency }
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/properties/:id
// @desc    Delete property
// @access  Private (Seller only - own properties)
router.delete('/:id', authenticateToken, requireRole('seller'), requireSellerApproval, async (req, res, next) => {
  try {
    const property = await storageService.getById('properties', req.params.id);
    
    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Property not found',
        message: 'The requested property does not exist'
      });
    }

    // Check if user owns this property
    if (property.sellerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only delete your own properties'
      });
    }

    await storageService.delete('properties', req.params.id);

    res.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/properties/seller/my-properties
// @desc    Get seller's own properties
// @access  Private (Seller only)
router.get('/seller/my-properties', authenticateToken, requireRole('seller'), requireSellerApproval, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = (property) => {
      if (property.sellerId !== req.user.id) return false;
      if (status && property.status !== status) return false;
      return true;
    };

    const result = await storageService.paginate('properties', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Add formatted currency fields
    result.data = result.data.map(property => ({
      ...property,
      priceFormatted: `₹${property.price.toLocaleString('en-IN')}`,
      rentAmountFormatted: property.rentAmount ? `₹${property.rentAmount.toLocaleString('en-IN')}/month` : null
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

// @route   POST /api/properties/:id/favorite
// @desc    Add property to favorites
// @access  Private (Customer only)
router.post('/:id/favorite', authenticateToken, requireRole('customer'), async (req, res, next) => {
  try {
    const property = await storageService.getById('properties', req.params.id);
    
    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Property not found',
        message: 'The requested property does not exist'
      });
    }

    // Check if already in favorites
    const existingFavorite = await storageService.findOne('customer_properties', {
      customerId: req.user.id,
      propertyId: req.params.id,
      status: 'favorite'
    });

    if (existingFavorite) {
      return res.status(409).json({
        success: false,
        error: 'Already in favorites',
        message: 'This property is already in your favorites'
      });
    }

    // Add to favorites
    const favorite = await storageService.create('customer_properties', {
      customerId: req.user.id,
      propertyId: req.params.id,
      property: property,
      addedAt: new Date().toISOString(),
      status: 'favorite'
    });

    res.status(201).json({
      success: true,
      message: 'Property added to favorites',
      data: { favorite }
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/properties/:id/favorite
// @desc    Remove property from favorites
// @access  Private (Customer only)
router.delete('/:id/favorite', authenticateToken, requireRole('customer'), async (req, res, next) => {
  try {
    const favorite = await storageService.findOne('customer_properties', {
      customerId: req.user.id,
      propertyId: req.params.id,
      status: 'favorite'
    });

    if (!favorite) {
      return res.status(404).json({
        success: false,
        error: 'Not in favorites',
        message: 'This property is not in your favorites'
      });
    }

    await storageService.delete('customer_properties', favorite.id);

    res.json({
      success: true,
      message: 'Property removed from favorites'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;