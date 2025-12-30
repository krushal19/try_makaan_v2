import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StorageService } from '../../core/services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class SellerApprovalService {
  private readonly PENDING_SELLERS_KEY = 'pending_sellers';

  constructor(private storageService: StorageService) {}

  getPendingSellers(): Observable<any[]> {
    const pendingSellers = this.storageService.getItem(this.PENDING_SELLERS_KEY) || [
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        businessName: 'Smith Properties',
        phone: '+91 9876543210',
        documents: ['PAN Card', 'Aadhaar Card'],
        appliedDate: '2024-02-10'
      }
    ];
    return of(pendingSellers);
  }

  approveSeller(sellerId: string): Observable<boolean> {
    const pendingSellers = this.storageService.getItem(this.PENDING_SELLERS_KEY) || [];
    const filteredSellers = pendingSellers.filter((s: any) => s.id !== sellerId);
    this.storageService.setItem(this.PENDING_SELLERS_KEY, filteredSellers);
    
    // Update user status in users list
    const users = this.storageService.getItem('all_users') || [];
    const userIndex = users.findIndex((u: any) => u.id === sellerId);
    if (userIndex !== -1) {
      users[userIndex].status = 'active';
      this.storageService.setItem('all_users', users);
    }
    
    return of(true);
  }

  rejectSeller(sellerId: string): Observable<boolean> {
    const pendingSellers = this.storageService.getItem(this.PENDING_SELLERS_KEY) || [];
    const filteredSellers = pendingSellers.filter((s: any) => s.id !== sellerId);
    this.storageService.setItem(this.PENDING_SELLERS_KEY, filteredSellers);
    return of(true);
  }
}