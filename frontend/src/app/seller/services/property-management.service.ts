import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Property } from '../../core/models/property.model';
import { StorageService } from '../../core/services/storage.service';
import { AuthService } from '../../core/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class PropertyManagementService {
  private propertiesSubject = new BehaviorSubject<Property[]>([]);
  public properties$ = this.propertiesSubject.asObservable();

  private readonly STORAGE_KEY = 'properties';

  constructor(
    private storageService: StorageService,
    private authService: AuthService
  ) {
    this.loadProperties();
  }

  async loadProperties(): Promise<void> {
    try {
      const allProperties = await this.storageService.getAll<Property>(this.STORAGE_KEY);
      const currentUser = this.authService.getCurrentUser();
      
      if (currentUser && currentUser.role === 'seller') {
        // Filter properties for current seller
        const sellerProperties = allProperties.filter(p => p.sellerId === currentUser.id);
        this.propertiesSubject.next(sellerProperties);
      } else {
        this.propertiesSubject.next(allProperties);
      }
    } catch (error) {
      console.error('Error loading properties:', error);
      this.propertiesSubject.next([]);
    }
  }

  async addProperty(propertyData: Omit<Property, 'id' | 'createdAt' | 'updatedAt' | 'views' | 'inquiries' | 'favorites'>): Promise<Property> {
    try {
      const currentUser = this.authService.getCurrentUser();
      if (!currentUser || currentUser.role !== 'seller') {
        throw new Error('Only sellers can add properties');
      }

      const newProperty: Property = {
        ...propertyData,
        id: this.generateId(),
        sellerId: currentUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
        views: 0,
        inquiries: 0,
        favorites: 0,
        isVerified: false
      };

      // Save to storage
      await this.storageService.save(this.STORAGE_KEY, newProperty.id, newProperty);
      
      // Reload properties to update the list
      await this.loadProperties();
      
      return newProperty;
    } catch (error) {
      console.error('Error adding property:', error);
      throw error;
    }
  }

  async updateProperty(propertyId: string, updates: Partial<Property>): Promise<Property> {
    try {
      const currentUser = this.authService.getCurrentUser();
      if (!currentUser || currentUser.role !== 'seller') {
        throw new Error('Only sellers can update properties');
      }

      const existingProperty = await this.storageService.get<Property>(this.STORAGE_KEY, propertyId);
      if (!existingProperty) {
        throw new Error('Property not found');
      }

      if (existingProperty.sellerId !== currentUser.id) {
        throw new Error('You can only update your own properties');
      }

      const updatedProperty: Property = {
        ...existingProperty,
        ...updates,
        updatedAt: new Date()
      };

      await this.storageService.save(this.STORAGE_KEY, propertyId, updatedProperty);
      await this.loadProperties();
      
      return updatedProperty;
    } catch (error) {
      console.error('Error updating property:', error);
      throw error;
    }
  }

  async deleteProperty(propertyId: string): Promise<void> {
    try {
      const currentUser = this.authService.getCurrentUser();
      if (!currentUser || currentUser.role !== 'seller') {
        throw new Error('Only sellers can delete properties');
      }

      const existingProperty = await this.storageService.get<Property>(this.STORAGE_KEY, propertyId);
      if (!existingProperty) {
        throw new Error('Property not found');
      }

      if (existingProperty.sellerId !== currentUser.id) {
        throw new Error('You can only delete your own properties');
      }

      await this.storageService.delete(this.STORAGE_KEY, propertyId);
      await this.loadProperties();
    } catch (error) {
      console.error('Error deleting property:', error);
      throw error;
    }
  }

  async getPropertyById(propertyId: string): Promise<Property | null> {
    try {
      return await this.storageService.get<Property>(this.STORAGE_KEY, propertyId);
    } catch (error) {
      console.error('Error getting property:', error);
      return null;
    }
  }

  getSellerProperties(): Observable<Property[]> {
    return this.properties$;
  }

  async getPropertyStats(): Promise<any> {
    const properties = this.propertiesSubject.value;
    
    return {
      total: properties.length,
      active: properties.filter(p => p.status === 'for_sale' || p.status === 'for_rent').length,
      sold: properties.filter(p => p.status === 'sold').length,
      rented: properties.filter(p => p.status === 'rented').length,
      draft: properties.filter(p => p.status === 'draft').length,
      totalViews: properties.reduce((sum, p) => sum + p.views, 0),
      totalInquiries: properties.reduce((sum, p) => sum + p.inquiries, 0)
    };
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}