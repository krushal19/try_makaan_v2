import { Component, OnInit } from '@angular/core';
import { CustomerDataService } from '../../services/customer-data.service';

@Component({
  selector: 'app-customer-dashboard',
  templateUrl: './customer-dashboard.component.html',
  styleUrls: ['./customer-dashboard.component.scss']
})
export class CustomerDashboardComponent implements OnInit {
  dashboardData: any = {};
  recentProperties: any[] = [];
  favoriteProperties: any[] = [];

  constructor(private customerService: CustomerDataService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.customerService.getDashboardData().subscribe(data => {
      this.dashboardData = data;
      this.recentProperties = data.recentProperties || [];
      this.favoriteProperties = data.favoriteProperties || [];
    });
  }
}