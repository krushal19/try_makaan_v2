import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-layout',
  template: `
    <div class="admin-layout">
      <div class="admin-sidebar">
        <div class="sidebar-header">
          <h3><i class="fas fa-shield-alt"></i> Admin Panel</h3>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/admin/dashboard" routerLinkActive="active" class="nav-item">
            <i class="fas fa-tachometer-alt"></i> Dashboard
          </a>
          <a routerLink="/admin/users" routerLinkActive="active" class="nav-item">
            <i class="fas fa-users"></i> User Management
          </a>
          <a routerLink="/admin/user-password" routerLinkActive="active" class="nav-item">
            <i class="fas fa-key"></i> User Passwords
          </a>
          <a routerLink="/admin/properties" routerLinkActive="active" class="nav-item">
            <i class="fas fa-building"></i> Properties
          </a>
          <a routerLink="/admin/agreements" routerLinkActive="active" class="nav-item">
            <i class="fas fa-file-contract"></i> Agreements
          </a>
        </nav>
      </div>
      
      <div class="admin-content">
        <div class="content-header">
          <div class="header-actions">
            <button class="btn btn-outline-danger" (click)="logout()">
              <i class="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </div>
        <div class="content-body">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent {
  logout(): void {
    // Implement logout logic
    console.log('Admin logout');
  }
}