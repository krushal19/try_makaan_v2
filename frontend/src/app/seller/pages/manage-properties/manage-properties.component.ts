import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PropertyManagementService } from '../../services/property-management.service';
import { CurrencyService } from '../../../core/services/currency.service';

@Component({
  selector: 'app-manage-properties',
  templateUrl: './manage-properties.component.html',
  styleUrls: ['./manage-properties.component.scss']
})
export class ManagePropertiesComponent implements OnInit {
  properties: any[] = [];
  filteredProperties: any[] = [];
  isLoading = true;
  searchTerm = '';
  filterStatus = 'all';
  
  statusOptions = [
    { value: 'all', label: 'All Properties' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'rented', label: 'Rented' },
    { value: 'sold', label: 'Sold' }
  ];

  constructor(
    public router: Router,
    private propertyService: PropertyManagementService,
    private currencyService: CurrencyService
  ) {}

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties(): void {
    this.isLoading = true;
    this.propertyService.getSellerProperties().subscribe({
      next: (properties) => {
        this.properties = properties;
        this.filteredProperties = properties;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading properties:', error);
        this.isLoading = false;
      }
    });
  }

  filterProperties(): void {
    let filtered = this.properties;

    // Filter by search term
    if (this.searchTerm) {
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        property.city.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        property.type.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(property => property.status === this.filterStatus);
    }

    this.filteredProperties = filtered;
  }

  onSearchChange(): void {
    this.filterProperties();
  }

  onStatusChange(): void {
    this.filterProperties();
  }

  editProperty(propertyId: string): void {
    this.router.navigate(['/seller/edit-property', propertyId]);
  }

  async deleteProperty(propertyId: string): Promise<void> {
    if (confirm('Are you sure you want to delete this property?')) {
      try {
        await this.propertyService.deleteProperty(propertyId);
        this.loadProperties();
      } catch (error) {
        console.error('Error deleting property:', error);
      }
    }
  }

  async togglePropertyStatus(property: any): Promise<void> {
    try {
      const newStatus = property.status === 'for_sale' ? 'draft' : 'for_sale';
      await this.propertyService.updateProperty(property.id, { status: newStatus });
      property.status = newStatus;
    } catch (error) {
      console.error('Error updating property status:', error);
    }
  }

  formatCurrency(value: number): string {
    return this.currencyService.formatIndianCurrency(value);
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'for_sale': return 'badge-success';
      case 'for_rent': return 'badge-info';
      case 'sold': return 'badge-warning';
      case 'rented': return 'badge-primary';
      case 'draft': return 'badge-secondary';
      case 'inactive': return 'badge-dark';
      default: return 'badge-secondary';
    }
  }
}