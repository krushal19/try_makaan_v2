import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-seller-dashboard',
  template: `
    <div class="seller-dashboard">
      <h2>Seller Dashboard</h2>
      <p>Welcome to your seller control panel</p>
      <!-- Implementation will be added here -->
    </div>
  `,
  styleUrls: ['./seller-dashboard.component.scss']
})
export class SellerDashboardComponent implements OnInit {
  constructor(private authService: AuthService) {}
  
  ngOnInit(): void {
    // Load dashboard data
  }
}