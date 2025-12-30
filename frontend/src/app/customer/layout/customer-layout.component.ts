import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Customer } from '../../core/models/user.model';

@Component({
  selector: 'app-customer-layout',
  templateUrl: './customer-layout.component.html',
  styleUrls: ['./customer-layout.component.scss']
})
export class CustomerLayoutComponent implements OnInit {
  customer: Customer | null = null;
  sidebarCollapsed = false;
  
  navigationItems = [
    {
      label: 'Dashboard',
      route: '/customer/dashboard',
      icon: 'fa-tachometer-alt',
      active: true
    },
    {
      label: 'Properties',
      route: '/customer/properties',
      icon: 'fa-home',
      badge: 0
    },
    {
      label: 'Rent Agreements',
      route: '/customer/agreements',
      icon: 'fa-file-contract',
      badge: 0
    },
    {
      label: 'Feedback',
      route: '/customer/feedback',
      icon: 'fa-star',
      badge: 0
    },
    {
      label: 'Profile',
      route: '/customer/profile',
      icon: 'fa-user'
    }
  ];
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.customer = user as Customer;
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
    if (this.customer) {
      // Update badges based on customer data
      const propertiesItem = this.navigationItems.find(item => item.route === '/customer/properties');
      if (propertiesItem) {
        propertiesItem.badge = this.customer.favoriteProperties?.length || 0;
      }
    }
  }
}