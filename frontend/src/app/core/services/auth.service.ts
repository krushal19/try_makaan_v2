import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { User, Customer, Seller, Admin } from '../models/user.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private readonly STORAGE_KEYS = {
    CURRENT_USER: 'current_user',
    CUSTOMERS: 'customers',
    SELLERS: 'sellers',
    ADMINS: 'admins'
  };

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {
    this.loadCurrentUser();
  }

  async login(email: string, password: string, role?: 'customer' | 'seller' | 'admin'): Promise<boolean> {
    try {
      let user: User | null = null;

      // Admin static login
      if (email === 'admin' && password === '123') {
        user = await this.getOrCreateAdmin();
      } else {
        // Find user in customers or sellers
        const customers = await this.storageService.getAll<Customer>(this.STORAGE_KEYS.CUSTOMERS);
        const sellers = await this.storageService.getAll<Seller>(this.STORAGE_KEYS.SELLERS);
        
        // Fix: Safely handle undefined from find()
        const foundUser = [...customers, ...sellers].find(u => u.email === email);
        user = foundUser || null;
        
        if (!user) {
          throw new Error('User not found');
        }

        // Verify password (in production, compare hashed passwords)
        if (user.password !== password) {
          throw new Error('Invalid password');
        }
        
        // Check seller approval status
        if (user.role === 'seller') {
          const seller = user as Seller;
          if (seller.approvalStatus !== 'approved') {
            throw new Error(`Seller account is ${seller.approvalStatus}. Please contact admin.`);
          }
        }
      }

      if (user) {
        // Set name property for compatibility
        user.name = `${user.firstName} ${user.lastName}`;
        await this.setCurrentUser(user);
        this.redirectAfterLogin(user);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  // Fix: Add overloaded login method for single user object
  async loginWithUser(user: Partial<User>): Promise<boolean> {
    if (!user.email) {
      throw new Error('Email is required');
    }
    
    // For demo, create a mock password
    return this.login(user.email, 'demo-password', user.role);
  }

  async register(userData: Partial<Customer | Seller>): Promise<boolean> {
    try {
      const newUser: Customer | Seller = {
        id: this.generateId(),
        email: userData.email!,
        name: `${userData.firstName} ${userData.lastName}`,
        firstName: userData.firstName!,
        lastName: userData.lastName!,
        phone: userData.phone!,
        password: userData.password!, // Store password (in production, hash this)
        role: userData.role!,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        ...userData
      } as Customer | Seller;

      // Set default values based on role
      if (newUser.role === 'customer') {
        const customer = newUser as Customer;
        customer.preferences = {
          emailNotifications: true,
          smsNotifications: false,
          marketingEmails: false
        };
        customer.favoriteProperties = [];
        
        await this.storageService.save(this.STORAGE_KEYS.CUSTOMERS, customer.id, customer);
      } else if (newUser.role === 'seller') {
        const seller = newUser as Seller;
        seller.approvalStatus = 'pending';
        seller.properties = [];
        seller.totalEarnings = 0;
        seller.commission = 5;
        seller.statistics = {
          totalProperties: 0,
          activeProperties: 0,
          soldProperties: 0,
          rentedProperties: 0,
          totalEarnings: 0,
          averageRating: 0,
          totalReviews: 0
        };
        seller.preferences = {
          emailNotifications: true,
          smsNotifications: false,
          marketingEmails: false,
          autoApproveInquiries: false
        };
        
        await this.storageService.save(this.STORAGE_KEYS.SELLERS, seller.id, seller);
      }

      return true;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    }
  }

  async logout(): Promise<void> {
    this.storageService.removeItem(this.STORAGE_KEYS.CURRENT_USER);
    this.currentUserSubject.next(null);
    this.router.navigate(['/']);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Fix: Return Observable<boolean> instead of boolean
  isAuthenticated(): Observable<boolean> {
    return new Observable<boolean>(observer => {
      observer.next(this.currentUserSubject.value !== null);
      observer.complete();
    });
  }

  // Add synchronous version for guards
  isAuthenticatedSync(): boolean {
    return this.currentUserSubject.value !== null;
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user ? user.role === role : false;
  }

  async updateUserProfile(updates: Partial<User>): Promise<void> {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      throw new Error('No user logged in');
    }

    const updatedUser = {
      ...currentUser,
      ...updates,
      updatedAt: new Date()
    };

    // Save to appropriate storage
    const storageKey = this.getStorageKeyForRole(currentUser.role);
    await this.storageService.save(storageKey, currentUser.id, updatedUser);
    
    // Update current user
    await this.setCurrentUser(updatedUser);
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    // In real app, verify current password and hash new password
    console.log('Password change requested');
    // For demo, just log the action
  }

  private async loadCurrentUser(): Promise<void> {
    try {
      const user = this.storageService.getItem(this.STORAGE_KEYS.CURRENT_USER);
      if (user) {
        this.currentUserSubject.next(user);
      }
    } catch (error) {
      console.error('Error loading current user:', error);
    }
  }

  private async setCurrentUser(user: User): Promise<void> {
    this.storageService.setItem(this.STORAGE_KEYS.CURRENT_USER, user);
    this.currentUserSubject.next(user);
  }

  private redirectAfterLogin(user: User): void {
    switch (user.role) {
      case 'admin':
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'seller':
        this.router.navigate(['/seller/dashboard']);
        break;
      case 'customer':
        this.router.navigate(['/customer/dashboard']);
        break;
      default:
        this.router.navigate(['/']);
    }
  }

  private async getOrCreateAdmin(): Promise<Admin> {
    let admin = this.storageService.getItem('admin_user');
    
    if (!admin) {
      admin = {
        id: 'admin_001',
        email: 'admin@makaan.com',
        name: 'System Administrator',
        firstName: 'System',
        lastName: 'Administrator',
        phone: '+91-9999999999',
        role: 'admin',
        adminLevel: 'super_admin',
        permissions: [
          {
            module: 'users',
            actions: ['create', 'read', 'update', 'delete', 'approve']
          },
          {
            module: 'properties',
            actions: ['create', 'read', 'update', 'delete', 'approve']
          },
          {
            module: 'agreements',
            actions: ['create', 'read', 'update', 'delete']
          },
          {
            module: 'analytics',
            actions: ['read']
          },
          {
            module: 'settings',
            actions: ['read', 'update']
          }
        ],
        loginAttempts: 0,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.storageService.setItem('admin_user', admin);
    }
    
    return admin;
  }

  private getStorageKeyForRole(role: string): string {
    switch (role) {
      case 'customer': return this.STORAGE_KEYS.CUSTOMERS;
      case 'seller': return this.STORAGE_KEYS.SELLERS;
      case 'admin': return this.STORAGE_KEYS.ADMINS;
      default: throw new Error('Invalid role');
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}