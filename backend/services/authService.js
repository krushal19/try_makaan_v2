const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/config');
const storageService = require('./storageService');

class AuthService {
  // Hash password
  async hashPassword(password) {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }

  // Compare password
  async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

  // Generate JWT token
  generateToken(user) {
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      approvalStatus: user.approvalStatus
    };

    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn
    });
  }

  // Register new user
  async register(userData) {
    const { email, password, role, ...otherData } = userData;

    // Check if user already exists
    const existingUser = await storageService.findOne('users', { email });
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await this.hashPassword(password);

    // Create user object
    const user = {
      ...otherData,
      email,
      password: hashedPassword,
      role,
      status: 'active',
      approvalStatus: role === 'seller' ? 'pending' : 'approved',
      currency: 'INR',
      currencySymbol: '₹',
      preferences: role === 'customer' ? {
        emailNotifications: true,
        smsNotifications: false,
        marketingEmails: false,
        preferredPropertyTypes: [],
        preferredCities: [],
        budgetRange: { min: 0, max: 0 }
      } : null
    };

    // Save user
    const savedUser = await storageService.create('users', user);

    // Remove password from response
    const { password: _, ...userResponse } = savedUser;

    // Generate token
    const token = this.generateToken(savedUser);

    return {
      user: userResponse,
      token,
      message: role === 'seller' 
        ? 'Registration successful. Your seller account is pending admin approval.'
        : 'Registration successful. Welcome to Makaan!'
    };
  }

  // Login user
  async login(email, password) {
    // Find user by email
    const user = await storageService.findOne('users', { email });
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check password
    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Check if user is active
    if (user.status !== 'active') {
      throw new Error('Your account has been deactivated. Please contact support.');
    }

    // Check seller approval status
    if (user.role === 'seller' && user.approvalStatus !== 'approved') {
      const statusMessages = {
        pending: 'Your seller account is pending admin approval. Please wait for approval.',
        rejected: 'Your seller account has been rejected. Please contact support for more information.'
      };
      throw new Error(statusMessages[user.approvalStatus] || 'Account approval required');
    }

    // Update last login
    await storageService.update('users', user.id, {
      lastLoginAt: new Date().toISOString()
    });

    // Remove password from response
    const { password: _, ...userResponse } = user;

    // Generate token
    const token = this.generateToken(user);

    return {
      user: userResponse,
      token,
      message: 'Login successful'
    };
  }

  // Admin login
  async adminLogin(username, password) {
    // Check admin credentials
    if (username !== config.admin.username || password !== config.admin.password) {
      throw new Error('Invalid admin credentials');
    }

    // Create admin user object
    const adminUser = {
      id: 'admin',
      username: config.admin.username,
      role: 'admin',
      email: 'admin@makaan.com',
      firstName: 'Admin',
      lastName: 'User',
      status: 'active',
      approvalStatus: 'approved'
    };

    // Generate token
    const token = this.generateToken(adminUser);

    return {
      user: adminUser,
      token,
      message: 'Admin login successful'
    };
  }

  // Get user profile
  async getProfile(userId) {
    const user = await storageService.getById('users', userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Remove password from response
    const { password: _, ...userProfile } = user;
    return userProfile;
  }

  // Update user profile
  async updateProfile(userId, updates) {
    const user = await storageService.getById('users', userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Don't allow updating sensitive fields
    const { password, role, approvalStatus, status, ...allowedUpdates } = updates;

    // Update user
    const updatedUser = await storageService.update('users', userId, allowedUpdates);

    // Remove password from response
    const { password: _, ...userResponse } = updatedUser;
    return userResponse;
  }

  // Change password
  async changePassword(userId, currentPassword, newPassword) {
    const user = await storageService.getById('users', userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Verify current password
    const isCurrentPasswordValid = await this.comparePassword(currentPassword, user.password);
    if (!isCurrentPasswordValid) {
      throw new Error('Current password is incorrect');
    }

    // Hash new password
    const hashedNewPassword = await this.hashPassword(newPassword);

    // Update password
    await storageService.update('users', userId, {
      password: hashedNewPassword,
      passwordChangedAt: new Date().toISOString()
    });

    return { message: 'Password changed successfully' };
  }

  // Verify token
  async verifyToken(token) {
    try {
      const decoded = jwt.verify(token, config.jwt.secret);
      const user = await storageService.getById('users', decoded.userId);
      
      if (!user || user.status !== 'active') {
        throw new Error('Invalid token');
      }

      return user;
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

  // Get all users (admin only)
  async getAllUsers(options = {}) {
    const {
      page = 1,
      limit = 10,
      role = null,
      status = null,
      approvalStatus = null,
      search = null
    } = options;

    let filter = null;

    if (role || status || approvalStatus || search) {
      filter = (user) => {
        if (role && user.role !== role) return false;
        if (status && user.status !== status) return false;
        if (approvalStatus && user.approvalStatus !== approvalStatus) return false;
        if (search) {
          const searchLower = search.toLowerCase();
          const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
          const email = user.email.toLowerCase();
          if (!fullName.includes(searchLower) && !email.includes(searchLower)) {
            return false;
          }
        }
        return true;
      };
    }

    const result = await storageService.paginate('users', {
      page,
      limit,
      sortBy: 'createdAt',
      sortOrder: 'desc',
      filter
    });

    // Remove passwords from response
    result.data = result.data.map(user => {
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });

    return result;
  }

  // Update user status (admin only)
  async updateUserStatus(userId, status) {
    const user = await storageService.getById('users', userId);
    if (!user) {
      throw new Error('User not found');
    }

    const updatedUser = await storageService.update('users', userId, { status });
    const { password: _, ...userResponse } = updatedUser;
    
    return userResponse;
  }

  // Approve/reject seller (admin only)
  async updateSellerApproval(userId, approvalStatus, rejectionReason = null) {
    const user = await storageService.getById('users', userId);
    if (!user) {
      throw new Error('User not found');
    }

    if (user.role !== 'seller') {
      throw new Error('User is not a seller');
    }

    const updates = {
      approvalStatus,
      approvalDate: new Date().toISOString()
    };

    if (rejectionReason) {
      updates.rejectionReason = rejectionReason;
    }

    const updatedUser = await storageService.update('users', userId, updates);
    const { password: _, ...userResponse } = updatedUser;
    
    return userResponse;
  }
}

// Create singleton instance
const authService = new AuthService();

module.exports = authService;