import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StorageService } from '../../core/services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class SellerDataService {
  private readonly SELLER_DATA_KEY = 'seller_data';
  private readonly AGREEMENTS_KEY = 'seller_agreements';

  constructor(private storageService: StorageService) {}

  getSellerData(): Observable<any> {
    const data = this.storageService.getItem(this.SELLER_DATA_KEY) || {
      totalProperties: 0,
      activeProperties: 0,
      totalInquiries: 0,
      monthlyRevenue: 0,
      recentActivities: []
    };
    return of(data);
  }

  updateSellerData(data: any): Observable<any> {
    this.storageService.setItem(this.SELLER_DATA_KEY, data);
    return of(data);
  }

  getAgreements(): Observable<any[]> {
    const agreements = this.storageService.getItem(this.AGREEMENTS_KEY) || [];
    return of(agreements);
  }

  async createAgreement(agreementData: any): Promise<any> {
    const agreements = this.storageService.getItem(this.AGREEMENTS_KEY) || [];
    agreements.push(agreementData);
    this.storageService.setItem(this.AGREEMENTS_KEY, agreements);
    return agreementData;
  }

  async updateAgreement(agreementId: string, updates: any): Promise<any> {
    const agreements = this.storageService.getItem(this.AGREEMENTS_KEY) || [];
    const index = agreements.findIndex((a: any) => a.id === agreementId);
    
    if (index !== -1) {
      agreements[index] = { ...agreements[index], ...updates, updatedAt: new Date() };
      this.storageService.setItem(this.AGREEMENTS_KEY, agreements);
      return agreements[index];
    }
    
    throw new Error('Agreement not found');
  }

  async deleteAgreement(agreementId: string): Promise<void> {
    const agreements = this.storageService.getItem(this.AGREEMENTS_KEY) || [];
    const filteredAgreements = agreements.filter((a: any) => a.id !== agreementId);
    this.storageService.setItem(this.AGREEMENTS_KEY, filteredAgreements);
  }

  getDashboardStats(): Observable<any> {
    return of({
      totalProperties: 12,
      activeProperties: 8,
      totalInquiries: 45,
      monthlyRevenue: 125000,
      recentActivities: [
        { type: 'inquiry', message: 'New inquiry for 3BHK Apartment', time: '2 hours ago' },
        { type: 'booking', message: 'Property booked in Andheri', time: '1 day ago' },
        { type: 'listing', message: 'New property listed successfully', time: '3 days ago' }
      ]
    });
  }
}