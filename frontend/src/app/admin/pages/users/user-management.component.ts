import { Component, OnInit } from '@angular/core';
import { UserManagementService } from '../../services/user-management.service';

@Component({
  selector: 'app-user-management',
  template: `
    <div class="user-management">
      <h2>User Management</h2>
      
      <div class="users-table">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td>{{user.name}}</td>
              <td>{{user.email}}</td>
              <td>{{user.role | titlecase}}</td>
              <td>
                <span class="badge" [class]="'badge-' + user.status">
                  {{user.status | titlecase}}
                </span>
              </td>
              <td>
                <button class="btn btn-sm btn-primary me-2" *ngIf="user.role === 'seller' && user.status === 'pending'" 
                        (click)="approveUser(user.id)">
                  Approve
                </button>
                <button class="btn btn-sm btn-danger" (click)="deleteUser(user.id)">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];

  constructor(private userService: UserManagementService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe(users => {
      this.users = users;
    });
  }

  approveUser(userId: string): void {
    this.userService.approveUser(userId).subscribe(() => {
      this.loadUsers();
    });
  }

  deleteUser(userId: string): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(userId).subscribe(() => {
        this.loadUsers();
      });
    }
  }
}