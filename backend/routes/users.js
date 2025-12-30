const express = require('express');
const router = express.Router();

const authService = require('../services/authService');
const storageService = require('../services/storageService');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// @route   GET /api/users
// @desc    Get all users with filters and pagination
// @access  Private (Admin only)
router.get('/', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      role,
      status,
      approvalStatus,
      search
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

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Admin or own profile)
router.get('/:id', authenticateToken, async (req, res, next) => {
  try {
    const userId = req.params.id;
    
    // Check if user is admin or accessing own profile
    if (req.user.role !== 'admin' && req.user.id !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only access your own profile'
      });
    }

    const user = await authService.getProfile(userId);
    
    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private (Admin or own profile)
router.put('/:id', authenticateToken, async (req, res, next) => {
  try {
    const userId = req.params.id;
    
    // Check if user is admin or updating own profile
    if (req.user.role !== 'admin' && req.user.id !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only update your own profile'
      });
    }

    // Non-admin users cannot update certain fields
    let updates = req.body;
    if (req.user.role !== 'admin') {
      const { role, status, approvalStatus, ...allowedUpdates } = req.body;
      updates = allowedUpdates;
    }

    const updatedUser = await authService.updateProfile(userId, updates);
    
    res.json({
      success: true,
      message: 'User updated successfully',
      data: { user: updatedUser }
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const userId = req.params.id;
    
    // Prevent admin from deleting themselves
    if (req.user.id === userId) {
      return res.status(400).json({
        success: false,
        error: 'Invalid operation',
        message: 'You cannot delete your own account'
      });
    }

    const user = await storageService.getById('users', userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        message: 'The requested user does not exist'
      });
    }

    await storageService.delete('users', userId);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/users/:id/status
// @desc    Update user status (activate/deactivate)
// @access  Private (Admin only)
router.put('/:id/status', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.body;
    
    if (!status || !['active', 'inactive'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status',
        message: 'Status must be either "active" or "inactive"'
      });
    }

    const updatedUser = await authService.updateUserStatus(req.params.id, status);
    
    res.json({
      success: true,
      message: `User ${status === 'active' ? 'activated' : 'deactivated'} successfully`,
      data: { user: updatedUser }
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/users/:id/approve
// @desc    Approve seller account
// @access  Private (Admin only)
router.put('/:id/approve', authenticateToken, requireAdmin, async (req, res, next) => {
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

// @route   PUT /api/users/:id/reject
// @desc    Reject seller account
// @access  Private (Admin only)
router.put('/:id/reject', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const { rejectionReason } = req.body;
    
    if (!rejectionReason) {
      return res.status(400).json({
        success: false,
        error: 'Rejection reason required',
        message: 'Please provide a reason for rejection'
      });
    }

    const updatedUser = await authService.updateSellerApproval(req.params.id, 'rejected', rejectionReason);
    
    res.json({
      success: true,
      message: 'Seller rejected successfully',
      data: { user: updatedUser }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/users/customer/:id/properties
// @desc    Get customer's properties (favorites, viewed, etc.)
// @access  Private (Customer or Admin)
router.get('/customer/:id/properties', authenticateToken, async (req, res, next) => {
  try {
    const customerId = req.params.id;
    
    // Check if user is admin or accessing own data
    if (req.user.role !== 'admin' && req.user.id !== customerId) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only access your own data'
      });
    }

    const {
      status = 'favorite',
      page = 1,
      limit = 10
    } = req.query;

    const filter = (cp) => {
      if (cp.customerId !== customerId) return false;
      if (status && cp.status !== status) return false;
      return true;
    };

    const result = await storageService.paginate('customer_properties', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy: 'addedAt',
      sortOrder: 'desc',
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

// @route   GET /api/users/seller/:id/properties
// @desc    Get seller's properties
// @access  Private (Seller or Admin)
router.get('/seller/:id/properties', authenticateToken, async (req, res, next) => {
  try {
    const sellerId = req.params.id;
    
    // Check if user is admin or accessing own data
    if (req.user.role !== 'admin' && req.user.id !== sellerId) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
        message: 'You can only access your own properties'
      });
    }

    const {
      status,
      page = 1,
      limit = 10
    } = req.query;

    const filter = (property) => {
      if (property.sellerId !== sellerId) return false;
      if (status && property.status !== status) return false;
      return true;
    };

    const result = await storageService.paginate('properties', {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy: 'createdAt',
      sortOrder: 'desc',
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

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Private (Admin only)
router.get('/stats', authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalCustomers,
      totalSellers,
      pendingSellers,
      activeUsers,
      inactiveUsers
    ] = await Promise.all([
      storageService.count('users'),
      storageService.count('users', { role: 'customer' }),
      storageService.count('users', { role: 'seller' }),
      storageService.count('users', { role: 'seller', approvalStatus: 'pending' }),
      storageService.count('users', { status: 'active' }),
      storageService.count('users', { status: 'inactive' })
    ]);

    const stats = {
      total: totalUsers,
      byRole: {
        customers: totalCustomers,
        sellers: totalSellers
      },
      byStatus: {
        active: activeUsers,
        inactive: inactiveUsers
      },
      sellerApprovals: {
        pending: pendingSellers
      }
    };

    res.json({
      success: true,
      data: { stats }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;