import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Seller } from '../../core/models/user.model';

@Component({
  selector: 'app-seller-layout',
  templateUrl: './seller-layout.component.html',
  styleUrls: ['./seller-layout.component.scss']
})
export class SellerLayoutComponent implements OnInit {
  seller: Seller | null = null;
  sidebarCollapsed = false;
  
  navigationItems = [
    {
      label: 'Dashboard',
      route: '/seller/dashboard',
      icon: 'fa-tachometer-alt',
      active: true
    },
    {
      label: 'Add Property',
      route: '/seller/add-property',
      icon: 'fa-plus-circle',
      color: 'success'
    },
    {
      label: 'Manage Properties',
      route: '/seller/manage-properties',
      icon: 'fa-building',
      badge: 0
    },
    {
      label: 'Agreements',
      route: '/seller/agreements',
      icon: 'fa-file-contract',
      badge: 0
    },
    {
      label: 'Documents',
      route: '/seller/documents',
      icon: 'fa-folder-open'
    },
    {
      label: 'Profile',
      route: '/seller/profile',
      icon: 'fa-user-tie'
    }
  ];
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.seller = user as Seller;
      this.updateNavigationBadges();
    });
  }
  
  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
  
  onLogout(): void {
    this.authService.logout();
  }
  
  private updateNavigationBadges(): void {
    if (this.seller) {
      // Update badges based on seller data
      const propertiesItem = this.navigationItems.find(item => item.route === '/seller/manage-properties');
      if (propertiesItem) {
        propertiesItem.badge = this.seller.properties?.length || 0;
      }
    }
  }
  
  getApprovalStatusClass(): string {
    if (!this.seller) return 'secondary';
    
    switch (this.seller.approvalStatus) {
      case 'approved': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'danger';
      default: return 'secondary';
    }
  }
  
  getApprovalStatusText(): string {
    if (!this.seller) return 'Unknown';
    
    switch (this.seller.approvalStatus) {
      case 'approved': return 'Approved';
      case 'pending': return 'Pending';
      case 'rejected': return 'Rejected';
      default: return 'Unknown';
    }
  }
}