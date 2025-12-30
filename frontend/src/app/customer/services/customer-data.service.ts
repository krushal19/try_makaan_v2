import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { StorageService } from '../../core/services/storage.service';
import { Property } from '../../core/models/property.model';

export interface CustomerProperty {
  id: string;
  property: Property;
  addedAt: Date;
  status: 'favorite' | 'viewed' | 'inquired';
  notes?: string;
}

export interface RentAgreement {
  id: string;
  propertyId: string;
  propertyTitle: string;
  landlordName: string;
  monthlyRent: number;
  securityDeposit: number;
  startDate: string;
  endDate: string;
  nextPaymentDate: string;
  status: 'active' | 'expired' | 'terminated';
  agreementDocument?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomerFeedback {
  id: string;
  propertyId: string;
  propertyTitle: string;
  customerId: string;
  sellerId: string;
  rating: number; // 1-5 stars
  title: string;
  comment: string;
  createdAt: Date;
  response?: {
    message: string;
    respondedAt: Date;
    respondedBy: string;
  };
}

export interface DashboardData {
  favoriteCount: number;
  viewedCount: number;
  agreementCount: number;
  inquiryCount: number;
  recentProperties: any[];
  favoriteProperties: any[];
}

@Injectable({
  providedIn: 'root'
})
export class CustomerDataService {
  private readonly STORAGE_KEYS = {
    PROPERTIES: 'customer_properties',
    AGREEMENTS: 'customer_agreements',
    FEEDBACK: 'customer_feedback'
  };
  
  private propertiesSubject = new BehaviorSubject<CustomerProperty[]>([]);
  private agreementsSubject = new BehaviorSubject<RentAgreement[]>([]);
  private feedbackSubject = new BehaviorSubject<CustomerFeedback[]>([]);
  
  public properties$ = this.propertiesSubject.asObservable();
  public agreements$ = this.agreementsSubject.asObservable();
  public feedback$ = this.feedbackSubject.asObservable();
  
  constructor(private storageService: StorageService) {
    this.loadAllData();
  }

  // Fix: Add missing methods that components expect
  getDashboardData(): Observable<DashboardData> {
    const mockData: DashboardData = {
      favoriteCount: 5,
      viewedCount: 12,
      agreementCount: 2,
      inquiryCount: 8,
      recentProperties: [
        {
          id: '1',
          title: '3BHK Apartment in Bandra',
          price: 4500000,
          city: 'Mumbai',
          images: ['/assets/images/property1.jpg']
        },
        {
          id: '2',
          title: '2BHK Flat in Andheri',
          price: 3200000,
          city: 'Mumbai',
          images: ['/assets/images/property2.jpg']
        }
      ],
      favoriteProperties: [
        {
          id: '3',
          title: 'Villa in Juhu',
          price: 8500000,
          city: 'Mumbai',
          images: ['/assets/images/property3.jpg']
        }
      ]
    };
    return of(mockData);
  }

  getAgreements(): Observable<RentAgreement[]> {
    const mockAgreements: RentAgreement[] = [
      {
        id: '1',
        propertyId: '1',
        propertyTitle: '3BHK Apartment in Bandra',
        landlordName: 'John Doe',
        monthlyRent: 45000,
        securityDeposit: 135000,
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        nextPaymentDate: '2024-02-01',
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        propertyId: '2',
        propertyTitle: '2BHK Flat in Andheri',
        landlordName: 'Jane Smith',
        monthlyRent: 32000,
        securityDeposit: 96000,
        startDate: '2024-02-15',
        endDate: '2025-02-14',
        nextPaymentDate: '2024-03-15',
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    return of(mockAgreements);
  }

  getFavoriteProperties(): Observable<CustomerProperty[]> {
    const mockProperties: CustomerProperty[] = [
      {
        id: '1',
        property: {
          id: '1',
          sellerId: 'seller_001',
          title: '3BHK Luxury Apartment',
          description: 'Beautiful 3BHK apartment with modern amenities',
          price: 4500000,
          currency: 'INR',
          priceType: 'total',
          type: 'apartment',
          status: 'for_sale',
          category: 'residential',
          address: 'Bandra West, Mumbai',
          area: 'Bandra',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400050',
          bedrooms: 3,
          bathrooms: 2,
          propertyArea: 1200,
          areaUnit: 'sqft',
          furnishingStatus: 'furnished',
          features: ['Parking', 'Balcony', 'Garden'],
          amenities: ['Swimming Pool', 'Gym', 'Security'],
          images: [{
            id: 'img1',
            url: '/assets/images/property1.jpg',
            isPrimary: true,
            order: 1
          }],
          documents: [],
          createdAt: new Date(),
          updatedAt: new Date(),
          views: 0,
          inquiries: 0,
          favorites: 0,
          isVerified: true
        } as Property,
        addedAt: new Date(),
        status: 'favorite'
      }
    ];
    return of(mockProperties);
  }

  getViewedProperties(): Observable<CustomerProperty[]> {
    const mockProperties: CustomerProperty[] = [
      {
        id: '2',
        property: {
          id: '2',
          sellerId: 'seller_002',
          title: '2BHK Modern Flat',
          description: 'Spacious 2BHK flat with modern amenities',
          price: 3200000,
          currency: 'INR',
          priceType: 'total',
          type: 'apartment',
          status: 'for_sale',
          category: 'residential',
          address: 'Andheri East, Mumbai',
          area: 'Andheri',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400069',
          bedrooms: 2,
          bathrooms: 2,
          propertyArea: 950,
          areaUnit: 'sqft',
          furnishingStatus: 'semi_furnished',
          features: ['Parking', 'Balcony'],
          amenities: ['Gym', 'Security'],
          images: [{
            id: 'img2',
            url: '/assets/images/property2.jpg',
            isPrimary: true,
            order: 1
          }],
          documents: [],
          createdAt: new Date(),
          updatedAt: new Date(),
          views: 0,
          inquiries: 0,
          favorites: 0,
          isVerified: true
        } as Property,
        addedAt: new Date(),
        status: 'viewed'
      }
    ];
    return of(mockProperties);
  }

  getInquiredProperties(): Observable<CustomerProperty[]> {
    const mockProperties: CustomerProperty[] = [
      {
        id: '3',
        property: {
          id: '3',
          sellerId: 'seller_003',
          title: 'Villa in Juhu',
          description: 'Luxurious villa with sea view',
          price: 8500000,
          currency: 'INR',
          priceType: 'total',
          type: 'villa',
          status: 'for_sale',
          category: 'residential',
          address: 'Juhu Beach, Mumbai',
          area: 'Juhu',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400049',
          bedrooms: 4,
          bathrooms: 3,
          propertyArea: 2500,
          areaUnit: 'sqft',
          furnishingStatus: 'furnished',
          features: ['Parking', 'Garden', 'Sea View'],
          amenities: ['Swimming Pool', 'Gym', 'Security', 'Club House'],
          images: [{
            id: 'img3',
            url: '/assets/images/property3.jpg',
            isPrimary: true,
            order: 1
          }],
          documents: [],
          createdAt: new Date(),
          updatedAt: new Date(),
          views: 0,
          inquiries: 0,
          favorites: 0,
          isVerified: true
        } as Property,
        addedAt: new Date(),
        status: 'inquired'
      }
    ];
    return of(mockProperties);
  }
  
  // Properties Management
  async addToFavorites(property: Property): Promise<void> {
    const properties = await this.getCustomerPropertiesAsync();
    const existingIndex = properties.findIndex(p => p.property.id === property.id);
    
    if (existingIndex === -1) {
      const customerProperty: CustomerProperty = {
        id: this.generateId(),
        property,
        addedAt: new Date(),
        status: 'favorite'
      };
      
      properties.push(customerProperty);
      await this.saveCustomerProperties(properties);
    }
  }
  
  async removeFromFavorites(propertyId: string): Promise<void> {
    const properties = await this.getCustomerPropertiesAsync();
    const filteredProperties = properties.filter(p => p.property.id !== propertyId);
    await this.saveCustomerProperties(filteredProperties);
  }
  
  async addToViewed(property: Property): Promise<void> {
    const properties = await this.getCustomerPropertiesAsync();
    const existingIndex = properties.findIndex(p => p.property.id === property.id);
    
    if (existingIndex === -1) {
      const customerProperty: CustomerProperty = {
        id: this.generateId(),
        property,
        addedAt: new Date(),
        status: 'viewed'
      };
      
      properties.push(customerProperty);
    } else {
      properties[existingIndex].addedAt = new Date();
    }
    
    await this.saveCustomerProperties(properties);
  }
  
  // Rent Agreements Management
  async createRentAgreement(agreement: Omit<RentAgreement, 'id' | 'createdAt' | 'updatedAt'>): Promise<RentAgreement> {
    const agreements = await this.getRentAgreements();
    const newAgreement: RentAgreement = {
      ...agreement,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    agreements.push(newAgreement);
    await this.saveRentAgreements(agreements);
    return newAgreement;
  }
  
  async getActiveAgreements(): Promise<RentAgreement[]> {
    const agreements = await this.getRentAgreements();
    return agreements.filter(a => a.status === 'active');
  }
  
  async getAgreementHistory(): Promise<RentAgreement[]> {
    const agreements = await this.getRentAgreements();
    return agreements.filter(a => a.status !== 'active');
  }
  
  // Feedback Management
  async submitFeedback(feedback: Omit<CustomerFeedback, 'id' | 'createdAt'>): Promise<CustomerFeedback> {
    const feedbackList = await this.getCustomerFeedbackAsync();
    const newFeedback: CustomerFeedback = {
      ...feedback,
      id: this.generateId(),
      createdAt: new Date()
    };
    
    feedbackList.push(newFeedback);
    await this.saveCustomerFeedback(feedbackList);
    return newFeedback;
  }
  
  async getCustomerFeedbackAsync(): Promise<CustomerFeedback[]> {
    return this.storageService.getItem(this.STORAGE_KEYS.FEEDBACK) || [];
  }
  
  // Private methods
  private async loadAllData(): Promise<void> {
    const [properties, agreements, feedback] = await Promise.all([
      this.getCustomerPropertiesAsync(),
      this.getRentAgreements(),
      this.getCustomerFeedbackAsync()
    ]);
    
    this.propertiesSubject.next(properties);
    this.agreementsSubject.next(agreements);
    this.feedbackSubject.next(feedback);
  }
  
  private async getCustomerPropertiesAsync(): Promise<CustomerProperty[]> {
    return this.storageService.getItem(this.STORAGE_KEYS.PROPERTIES) || [];
  }
  
  private async saveCustomerProperties(properties: CustomerProperty[]): Promise<void> {
    this.storageService.setItem(this.STORAGE_KEYS.PROPERTIES, properties);
    this.propertiesSubject.next(properties);
  }
  
  private async getRentAgreements(): Promise<RentAgreement[]> {
    return this.storageService.getItem(this.STORAGE_KEYS.AGREEMENTS) || [];
  }
  
  private async saveRentAgreements(agreements: RentAgreement[]): Promise<void> {
    this.storageService.setItem(this.STORAGE_KEYS.AGREEMENTS, agreements);
    this.agreementsSubject.next(agreements);
  }
  
  private async saveCustomerFeedback(feedback: CustomerFeedback[]): Promise<void> {
    this.storageService.setItem(this.STORAGE_KEYS.FEEDBACK, feedback);
    this.feedbackSubject.next(feedback);
  }
  
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}