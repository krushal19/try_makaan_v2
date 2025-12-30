const express = require('express');
const router = express.Router();

const authService = require('../services/authService');
const storageService = require('../services/storageService');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validate, adminLoginSchema } = require('../middleware/validation');

// @route   POST /api/admin/login
// @desc    Admin login
// @access  Public
router.post('/login', validate(adminLoginSchema), async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const result = await authService.adminLogin(username, password);
    
    res.json({
      success: true,
      message: result.message,
      data: {
        user: result.user,
        token: result.token
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard statistics
// @access  Private (Admin only)
router.get('/dashboard', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    // Get user statistics
    const [
      totalUsers,
      totalCustomers,
      totalSellers,
      activeSellers,
      pendingSellers,
      rejectedSellers
    ] = await Promise.all([
      storageService.count('users'),
      storageService.count('users', { role: 'customer' }),
      storageService.count('users', { role: 'seller' }),
      storageService.count('users', { role: 'seller', approvalStatus: 'approved' }),
      storageService.count('users', { role: 'seller', approvalStatus: 'pending' }),
      storageService.count('users', { role: 'seller', approvalStatus: 'rejected' })
    ]);

    // Get property statistics
    const [
      totalProperties,
      propertiesForSale,
      propertiesForRent,
      soldProperties,
      rentedProperties
    ] = await Promise.all([
      storageService.count('properties'),
      storageService.count('properties', { status: 'for_sale' }),
      storageService.count('properties', { status: 'for_rent' }),
      storageService.count('properties', { status: 'sold' }),
      storageService.count('properties', { status: 'rented' })
    ]);

    // Get agreement statistics
    const [
      totalAgreements,
      activeAgreements,
      expiredAgreements,
      terminatedAgreements
    ] = await Promise.all([
      storageService.count('agreements'),
      storageService.count('agreements', { status: 'active' }),
      storageService.count('agreements', { status: 'expired' }),
      storageService.count('agreements', { status: 'terminated' })
    ]);

    // Get feedback statistics
    const [
      totalFeedback,
      averageRating
    ] = await Promise.all([
      storageService.count('feedback'),
      calculateAverageRating()
    ]);

    // Calculate revenue statistics (from agreements)
    const revenueStats = await calculateRevenueStats();

    // Get recent activities
    const recentUsers = await storageService.paginate('users', {
      page: 1,
      limit: 5,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    });

    const recentProperties = await storageService.paginate('properties', {
      page: 1,
      limit: 5,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    });

    const recentAgreements = await storageService.paginate('agreements', {
      page: 1,
      limit: 5,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    });

    const dashboardData = {
      statistics: {
        users: {
          total: totalUsers,
          customers: totalCustomers,
          sellers: {
            total: totalSellers,
            active: activeSellers,
            pending: pendingSellers,
            rejected: rejectedSellers
          }
        },
        properties: {
          total: totalProperties,
          forSale: propertiesForSale,
          forRent: propertiesForRent,
          sold: soldProperties,
          rented: rentedProperties
        },
        agreements: {
          total: totalAgreements,
          active: activeAgreements,
          expired: expiredAgreements,
          terminated: terminatedAgreements
        },
        feedback: {
          total: totalFeedback,
          averageRating: averageRating
        },
        revenue: revenueStats
      },
      recentActivities: {
        users: recentUsers.data.map(user => ({
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          role: user.role,
          status: user.status,
          approvalStatus: user.approvalStatus,
          createdAt: user.createdAt
        })),
        properties: recentProperties.data.map(property => ({
          id: property.id,
          title: property.title,
          price: property.price,
          priceFormatted: `₹${property.price.toLocaleString('en-IN')}`,
          city: property.city,
          status: property.status,
          createdAt: property.createdAt
        })),
        agreements: recentAgreements.data.map(agreement => ({
          id: agreement.id,
          propertyTitle: agreement.property?.title || 'Unknown Property',
          monthlyRent: agreement.monthlyRent,
          monthlyRentFormatted: `₹${agreement.monthlyRent.toLocaleString('en-IN')}/month`,
          status: agreement.status,
          createdAt: agreement.createdAt
        }))
      }
    };

    res.json({
      success: true,
      data: dashboardData
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/sellers/pending
// @desc    Get pending seller approvals
// @access  Private (Admin only)
router.get('/sellers/pending', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = (user) => user.role === 'seller' && user.approvalStatus === 'pending';

    const result = await storageService.paginate('users', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Remove passwords from response
    result.data = result.data.map(user => {
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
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

// @route   PUT /api/admin/sellers/:id/approve
// @desc    Approve seller
// @access  Private (Admin only)
router.put('/sellers/:id/approve', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const updatedUser = await authService.updateSellerApproval(req.params.id, 'approved');
    
    res.json({
      success: true,
      message: 'Seller approved successfully',
      data: { user: updatedUser }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/admin/sellers/:id/reject
// @desc    Reject seller
// @access  Private (Admin only)
router.put('/sellers/:id/reject', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const { rejectionReason } = req.body;
    
    if (!rejectionReason || rejectionReason.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Rejection reason required',
        message: 'Please provide a reason for rejection'
      });
    }

    const updatedUser = await authService.updateSellerApproval(req.params.id, 'rejected', rejectionReason.trim());
    
    res.json({
      success: true,
      message: 'Seller rejected successfully',
      data: { user: updatedUser }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/users
// @desc    Get all users with advanced filters
// @access  Private (Admin only)
router.get('/users', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      role,
      status,
      approvalStatus,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const result = await authService.getAllUsers({
      page: parseInt(page),
      limit: parseInt(limit),
      role,
      status,
      approvalStatus,
      search
    });

    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination,
      filters: {
        role,
        status,
        approvalStatus,
        search
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/properties
// @desc    Get all properties with admin view
// @access  Private (Admin only)
router.get('/properties', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      city,
      sellerId,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    let filter = null;
    
    if (status || city || sellerId) {
      filter = (property) => {
        if (status && property.status !== status) return false;
        if (city && property.city.toLowerCase() !== city.toLowerCase()) return false;
        if (sellerId && property.sellerId !== sellerId) return false;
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

    // Add formatted currency fields and seller info
    const propertiesWithDetails = await Promise.all(
      result.data.map(async (property) => {
        const seller = await storageService.getById('users', property.sellerId);
        return {
          ...property,
          priceFormatted: `₹${property.price.toLocaleString('en-IN')}`,
          rentAmountFormatted: property.rentAmount ? `₹${property.rentAmount.toLocaleString('en-IN')}/month` : null,
          seller: seller ? {
            id: seller.id,
            name: `${seller.firstName} ${seller.lastName}`,
            email: seller.email,
            phone: seller.phone
          } : null
        };
      })
    );

    res.json({
      success: true,
      data: propertiesWithDetails,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/agreements
// @desc    Get all agreements with admin view
// @access  Private (Admin only)
router.get('/agreements', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    let filter = null;
    
    if (status) {
      filter = (agreement) => agreement.status === status;
    }

    const result = await storageService.paginate('agreements', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Add formatted currency fields and user info
    const agreementsWithDetails = await Promise.all(
      result.data.map(async (agreement) => {
        const [customer, seller] = await Promise.all([
          storageService.getById('users', agreement.customerId),
          storageService.getById('users', agreement.sellerId)
        ]);

        return {
          ...agreement,
          monthlyRentFormatted: `₹${agreement.monthlyRent.toLocaleString('en-IN')}/month`,
          securityDepositFormatted: `₹${agreement.securityDeposit.toLocaleString('en-IN')}`,
          customer: customer ? {
            id: customer.id,
            name: `${customer.firstName} ${customer.lastName}`,
            email: customer.email,
            phone: customer.phone
          } : null,
          seller: seller ? {
            id: seller.id,
            name: `${seller.firstName} ${seller.lastName}`,
            email: seller.email,
            phone: seller.phone
          } : null
        };
      })
    );

    res.json({
      success: true,
      data: agreementsWithDetails,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/feedback
// @desc    Get all feedback with admin view
// @access  Private (Admin only)
router.get('/feedback', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      rating,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    let filter = null;
    
    if (rating) {
      filter = (feedback) => feedback.rating === parseInt(rating);
    }

    const result = await storageService.paginate('feedback', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder,
      filter
    });

    // Add user info
    const feedbackWithDetails = await Promise.all(
      result.data.map(async (feedback) => {
        const [customer, seller] = await Promise.all([
          storageService.getById('users', feedback.customerId),
          storageService.getById('users', feedback.sellerId)
        ]);

        return {
          ...feedback,
          customer: customer ? {
            id: customer.id,
            name: `${customer.firstName} ${customer.lastName}`,
            email: customer.email
          } : null,
          seller: seller ? {
            id: seller.id,
            name: `${seller.firstName} ${seller.lastName}`,
            email: seller.email
          } : null
        };
      })
    );

    res.json({
      success: true,
      data: feedbackWithDetails,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
});

// Helper functions
async function calculateAverageRating() {
  try {
    const allFeedback = await storageService.getAll('feedback');
    if (allFeedback.length === 0) return 0;
    
    const totalRating = allFeedback.reduce((sum, feedback) => sum + feedback.rating, 0);
    return Math.round((totalRating / allFeedback.length) * 10) / 10;
  } catch (error) {
    console.error('Error calculating average rating:', error);
    return 0;
  }
}

async function calculateRevenueStats() {
  try {
    const activeAgreements = await storageService.find('agreements', { status: 'active' });
    
    const monthlyRevenue = activeAgreements.reduce((sum, agreement) => sum + agreement.monthlyRent, 0);
    const totalSecurityDeposits = activeAgreements.reduce((sum, agreement) => sum + agreement.securityDeposit, 0);
    
    return {
      monthlyRevenue,
      monthlyRevenueFormatted: `₹${monthlyRevenue.toLocaleString('en-IN')}/month`,
      totalSecurityDeposits,
      totalSecurityDepositsFormatted: `₹${totalSecurityDeposits.toLocaleString('en-IN')}`,
      activeAgreements: activeAgreements.length
    };
  } catch (error) {
    console.error('Error calculating revenue stats:', error);
    return {
      monthlyRevenue: 0,
      monthlyRevenueFormatted: '₹0/month',
      totalSecurityDeposits: 0,
      totalSecurityDepositsFormatted: '₹0',
      activeAgreements: 0
    };
  }
}

module.exports = router;