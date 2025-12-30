import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StorageService } from '../../core/services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class UserManagementService {
  private readonly USERS_KEY = 'all_users';

  constructor(private storageService: StorageService) {}

  getAllUsers(): Observable<any[]> {
    const users = this.storageService.getItem(this.USERS_KEY) || [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'customer',
        status: 'active',
        createdAt: '2024-01-15'
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'seller',
        status: 'pending',
        createdAt: '2024-02-10'
      },
      {
        id: '3',
        name: 'Mike Johnson',
        email: 'mike@example.com',
        role: 'seller',
        status: 'active',
        createdAt: '2024-01-20'
      }
    ];
    return of(users);
  }

  approveUser(userId: string): Observable<any> {
    const users = this.storageService.getItem(this.USERS_KEY) || [];
    const userIndex = users.findIndex((u: any) => u.id === userId);
    if (userIndex !== -1) {
      users[userIndex].status = 'active';
      this.storageService.setItem(this.USERS_KEY, users);
    }
    return of(true);
  }

  deleteUser(userId: string): Observable<boolean> {
    const users = this.storageService.getItem(this.USERS_KEY) || [];
    const filteredUsers = users.filter((u: any) => u.id !== userId);
    this.storageService.setItem(this.USERS_KEY, filteredUsers);
    return of(true);
  }

  updateUserStatus(userId: string, status: string): Observable<any> {
    const users = this.storageService.getItem(this.USERS_KEY) || [];
    const userIndex = users.findIndex((u: any) => u.id === userId);
    if (userIndex !== -1) {
      users[userIndex].status = status;
      this.storageService.setItem(this.USERS_KEY, users);
      return of(users[userIndex]);
    }
    return of(null);
  }
}