import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { StorageService } from '../../core/services/storage.service';

export interface Admin {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin';
  permissions: string[];
  lastLogin?: Date;
  loginAttempts: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminSession {
  adminId: string;
  loginTime: Date;
  lastActivity: Date;
  ipAddress: string;
  userAgent: string;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  private readonly ADMIN_CREDENTIALS = {
    username: 'admin',
    password: '123'
  };
  
  private readonly STORAGE_KEYS = {
    ADMIN_SESSION: 'admin_session',
    ADMIN_DATA: 'admin_data'
  };
  
  private currentAdminSubject = new BehaviorSubject<Admin | null>(null);
  public currentAdmin$ = this.currentAdminSubject.asObservable();
  
  private sessionSubject = new BehaviorSubject<AdminSession | null>(null);
  public session$ = this.sessionSubject.asObservable();
  
  constructor(
    private storageService: StorageService,
    private router: Router
  ) {
    this.loadAdminSession();
  }
  
  async login(username: string, password: string): Promise<boolean> {
    try {
      // Validate static credentials
      if (username !== this.ADMIN_CREDENTIALS.username || 
          password !== this.ADMIN_CREDENTIALS.password) {
        throw new Error('Invalid credentials');
      }
      
      // Create admin user if doesn't exist
      let admin = await this.getAdminUser();
      if (!admin) {
        admin = await this.createDefaultAdmin();
      }
      
      // Update login info
      admin.lastLogin = new Date();
      admin.loginAttempts = 0;
      await this.storageService.save(this.STORAGE_KEYS.ADMIN_DATA, 'admin', admin);
      
      // Create session
      const session: AdminSession = {
        adminId: admin.id,
        loginTime: new Date(),
        lastActivity: new Date(),
        ipAddress: '127.0.0.1', // In real app, get actual IP
        userAgent: navigator.userAgent,
        isActive: true
      };
      
      await this.storageService.save(this.STORAGE_KEYS.ADMIN_SESSION, 'current', session);
      
      // Update subjects
      this.currentAdminSubject.next(admin);
      this.sessionSubject.next(session);
      
      return true;
      
    } catch (error) {
      console.error('Admin login failed:', error);
      
      // Update failed login attempts
      const admin = await this.getAdminUser();
      if (admin) {
        admin.loginAttempts = (admin.loginAttempts || 0) + 1;
        await this.storageService.save(this.STORAGE_KEYS.ADMIN_DATA, 'admin', admin);
      }
      
      return false;
    }
  }
  
  async logout(): Promise<void> {
    // Clear session
    await this.storageService.delete(this.STORAGE_KEYS.ADMIN_SESSION, 'current');
    
    // Update subjects
    this.currentAdminSubject.next(null);
    this.sessionSubject.next(null);
    
    // Redirect to login
    this.router.navigate(['/admin/login']);
  }
  
  async isAuthenticated(): Promise<boolean> {
    const session = await this.storageService.get<AdminSession>(
      this.STORAGE_KEYS.ADMIN_SESSION, 
      'current'
    );
    
    if (!session || !session.isActive) {
      return false;
    }
    
    // Check session timeout (24 hours)
    const sessionAge = Date.now() - new Date(session.loginTime).getTime();
    const maxSessionAge = 24 * 60 * 60 * 1000; // 24 hours
    
    if (sessionAge > maxSessionAge) {
      await this.logout();
      return false;
    }
    
    // Update last activity
    session.lastActivity = new Date();
    await this.storageService.save(this.STORAGE_KEYS.ADMIN_SESSION, 'current', session);
    
    return true;
  }
  
  getCurrentAdmin(): Admin | null {
    return this.currentAdminSubject.value;
  }
  
  hasPermission(permission: string): boolean {
    const admin = this.getCurrentAdmin();
    if (!admin) return false;
    
    // Admin has all permissions
    return admin.permissions.includes(permission) || admin.permissions.includes('*');
  }
  
  private async loadAdminSession(): Promise<void> {
    try {
      const session = await this.storageService.get<AdminSession>(
        this.STORAGE_KEYS.ADMIN_SESSION, 
        'current'
      );
      
      if (session && session.isActive) {
        const admin = await this.getAdminUser();
        if (admin) {
          this.currentAdminSubject.next(admin);
          this.sessionSubject.next(session);
        }
      }
    } catch (error) {
      console.error('Error loading admin session:', error);
    }
  }
  
  private async getAdminUser(): Promise<Admin | null> {
    return await this.storageService.get<Admin>(this.STORAGE_KEYS.ADMIN_DATA, 'admin');
  }
  
  private async createDefaultAdmin(): Promise<Admin> {
    const admin: Admin = {
      id: 'admin_001',
      username: 'admin',
      email: 'admin@makaan.com',
      firstName: 'System',
      lastName: 'Administrator',
      role: 'admin',
      permissions: ['*'], // All permissions
      loginAttempts: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    await this.storageService.save(this.STORAGE_KEYS.ADMIN_DATA, 'admin', admin);
    return admin;
  }
}