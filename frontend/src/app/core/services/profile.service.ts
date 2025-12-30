import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, Customer, Seller } from '../models/user.model';
import { AuthService } from './auth.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private profileSubject = new BehaviorSubject<User | null>(null);
  public profile$ = this.profileSubject.asObservable();

  constructor(
    private authService: AuthService,
    private storageService: StorageService
  ) {
    // Subscribe to current user changes
    this.authService.currentUser$.subscribe(user => {
      this.profileSubject.next(user);
    });
  }

  getCurrentProfile(): User | null {
    return this.profileSubject.value;
  }

  async updateProfile(updates: Partial<User>): Promise<boolean> {
    try {
      const currentUser = this.getCurrentProfile();
      if (!currentUser) {
        throw new Error('No user logged in');
      }

      const updatedUser = {
        ...currentUser,
        ...updates,
        updatedAt: new Date()
      };

      // Update in storage based on role
      const storageKey = this.getStorageKeyForRole(currentUser.role);
      await this.storageService.save(storageKey, currentUser.id, updatedUser);
      
      // Update auth service current user
      await this.authService.updateUserProfile(updates);
      
      // Update local subject
      this.profileSubject.next(updatedUser);
      
      return true;
    } catch (error) {
      console.error('Profile update failed:', error);
      return false;
    }
  }

  async updatePassword(currentPassword: string, newPassword: string): Promise<boolean> {
    try {
      const currentUser = this.getCurrentProfile();
      if (!currentUser) {
        throw new Error('No user logged in');
      }

      // Verify current password
      if (currentUser.password !== currentPassword) {
        throw new Error('Current password is incorrect');
      }

      // Update password
      return await this.updateProfile({ password: newPassword });
    } catch (error) {
      console.error('Password update failed:', error);
      throw error;
    }
  }

  async uploadAvatar(file: File): Promise<string> {
    // In a real app, upload to cloud storage
    // For demo, create a data URL
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  private getStorageKeyForRole(role: string): string {
    switch (role) {
      case 'customer': return 'customers';
      case 'seller': return 'sellers';
      case 'admin': return 'admins';
      default: throw new Error('Invalid role');
    }
  }
}