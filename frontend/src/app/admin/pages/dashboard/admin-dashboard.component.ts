import { Component, OnInit } from '@angular/core';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-admin-dashboard',
  template: `
    <div class="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <p>Welcome to Makaan Real Estate Admin Panel</p>
      <!-- Implementation will be added here -->
    </div>
  `,
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  constructor(private adminAuthService: AdminAuthService) {}
  
  ngOnInit(): void {
    // Load dashboard data
  }
}