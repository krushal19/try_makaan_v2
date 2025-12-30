import { Component, OnInit } from '@angular/core';
import { CustomerDataService } from '../../services/customer-data.service';

@Component({
  selector: 'app-customer-properties',
  template: `
    <div class="customer-properties">
      <div class="page-header">
        <h2><i class="fas fa-building"></i> My Properties</h2>
        <p>Manage your favorite and viewed properties</p>
      </div>
      
      <div class="properties-tabs">
        <button class="tab-btn" [class.active]="activeTab === 'favorites'" (click)="activeTab = 'favorites'">
          <i class="fas fa-heart"></i> Favorites ({{favoriteProperties.length}})
        </button>
        <button class="tab-btn" [class.active]="activeTab === 'viewed'" (click)="activeTab = 'viewed'">
          <i class="fas fa-eye"></i> Recently Viewed ({{viewedProperties.length}})
        </button>
        <button class="tab-btn" [class.active]="activeTab === 'inquired'" (click)="activeTab = 'inquired'">
          <i class="fas fa-question-circle"></i> Inquired ({{inquiredProperties.length}})
        </button>
      </div>
      
      <div class="properties-content">
        <div class="properties-grid" *ngIf="getCurrentProperties().length > 0">
          <app-property-card 
            *ngFor="let property of getCurrentProperties()" 
            [property]="property">
          </app-property-card>
        </div>
        
        <div class="empty-state" *ngIf="getCurrentProperties().length === 0">
          <i class="fas fa-home"></i>
          <h3>No Properties Found</h3>
          <p>{{getEmptyMessage()}}</p>
          <button class="btn btn-primary" routerLink="/properties">
            Browse Properties
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./customer-properties.component.scss']
})
export class CustomerPropertiesComponent implements OnInit {
  activeTab = 'favorites';
  favoriteProperties: any[] = [];
  viewedProperties: any[] = [];
  inquiredProperties: any[] = [];

  constructor(private customerService: CustomerDataService) {}

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties(): void {
    this.customerService.getFavoriteProperties().subscribe(props => {
      this.favoriteProperties = props;
    });
    
    this.customerService.getViewedProperties().subscribe(props => {
      this.viewedProperties = props;
    });
    
    this.customerService.getInquiredProperties().subscribe(props => {
      this.inquiredProperties = props;
    });
  }

  getCurrentProperties(): any[] {
    switch (this.activeTab) {
      case 'favorites': return this.favoriteProperties;
      case 'viewed': return this.viewedProperties;
      case 'inquired': return this.inquiredProperties;
      default: return [];
    }
  }

  getEmptyMessage(): string {
    switch (this.activeTab) {
      case 'favorites': return 'You haven\'t added any properties to favorites yet.';
      case 'viewed': return 'You haven\'t viewed any properties recently.';
      case 'inquired': return 'You haven\'t made any property inquiries yet.';
      default: return 'No properties found.';
    }
  }
}