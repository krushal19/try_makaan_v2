export interface User {
  id: string;
  email: string;
  name: string; // Added for compatibility
  firstName: string;
  lastName: string;
  phone: string;
  password: string; // Added password field
  avatar?: string;
  role: 'customer' | 'seller' | 'admin';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer extends User {
  role: 'customer';
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  dateOfBirth?: Date;
  occupation?: string;
  company?: string;
  preferences?: {
    preferredPropertyTypes?: string[];
    preferredCities?: string[];
    budgetRange?: {
      min: number;
      max: number;
    };
    emailNotifications: boolean;
    smsNotifications: boolean;
    marketingEmails: boolean;
  };
  favoriteProperties?: string[];
}

export interface Seller extends User {
  role: 'seller';
  properties?: any[]; // Added for compatibility
  totalEarnings?: number; // Added for compatibility
  commission?: number; // Added for compatibility
  approvalStatus: 'pending' | 'approved' | 'rejected' | 'suspended';
  approvalDate?: Date;
  approvedBy?: string;
  rejectionReason?: string;
  businessInfo: {
    companyName?: string;
    licenseNumber?: string;
    gstNumber?: string;
    panNumber: string;
    aadharNumber: string;
    businessAddress: string;
    businessType: 'individual' | 'company' | 'partnership';
    experienceYears: number;
  };
  bankDetails: {
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    accountHolderName: string;
  };
  documents: {
    panCard?: string;
    aadharCard?: string;
    businessLicense?: string;
    gstCertificate?: string;
    bankStatement?: string;
  };
  statistics: {
    totalProperties: number;
    activeProperties: number;
    soldProperties: number;
    rentedProperties: number;
    totalEarnings: number;
    averageRating: number;
    totalReviews: number;
  };
  preferences: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    marketingEmails: boolean;
    autoApproveInquiries: boolean;
  };
}

export interface Admin extends User {
  role: 'admin';
  permissions: AdminPermission[];
  lastLogin?: Date;
  loginAttempts: number;
  adminLevel: 'super_admin' | 'admin' | 'moderator';
}

export interface AdminPermission {
  module: 'users' | 'properties' | 'agreements' | 'analytics' | 'settings';
  actions: ('create' | 'read' | 'update' | 'delete' | 'approve')[];
}