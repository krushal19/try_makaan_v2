import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SellerDataService } from '../../services/seller-data.service';

@Component({
  selector: 'app-seller-agreements',
  template: `
    <div class="agreements-container">
      <div class="page-header d-flex justify-content-between align-items-center">
        <div>
          <h2><i class="fas fa-file-contract"></i> Rental Agreements</h2>
          <p>Manage agreements with your tenants</p>
        </div>
        <button class="btn btn-primary" (click)="createNewAgreement()">
          <i class="fas fa-plus"></i> New Agreement
        </button>
      </div>
      
      <div class="agreements-list" *ngIf="agreements.length > 0">
        <div class="agreement-card" *ngFor="let agreement of agreements">
          <div class="agreement-header">
            <h4>{{agreement.propertyTitle}}</h4>
            <span class="status-badge" [class]="'badge-' + agreement.status">
              {{agreement.status | titlecase}}
            </span>
          </div>
          <div class="agreement-details">
            <p><strong>Tenant:</strong> {{agreement.tenantName}}</p>
            <p><strong>Duration:</strong> {{agreement.startDate | date}} - {{agreement.endDate | date}}</p>
            <p><strong>Monthly Rent:</strong> ₹{{agreement.monthlyRent | number}}</p>
          </div>
          <div class="agreement-actions">
            <button class="btn btn-sm btn-outline-primary me-2" (click)="viewAgreement(agreement.id)">
              <i class="fas fa-eye"></i> View
            </button>
            <button class="btn btn-sm btn-outline-secondary" (click)="editAgreement(agreement.id)">
              <i class="fas fa-edit"></i> Edit
            </button>
          </div>
        </div>
      </div>
      
      <div class="empty-state" *ngIf="agreements.length === 0">
        <i class="fas fa-file-contract fa-3x text-muted mb-3"></i>
        <h4>No Agreements Found</h4>
        <p>You haven't created any rental agreements yet.</p>
        <button class="btn btn-primary" (click)="createNewAgreement()">
          <i class="fas fa-plus"></i> Create Your First Agreement
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./seller-agreements.component.scss']
})
export class SellerAgreementsComponent implements OnInit {
  agreements: any[] = [];

  constructor(
    private sellerService: SellerDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAgreements();
  }

  loadAgreements(): void {
    this.sellerService.getAgreements().subscribe(agreements => {
      this.agreements = agreements;
    });
  }

  createNewAgreement(): void {
    this.router.navigate(['/seller/agreements/new']);
  }

  viewAgreement(agreementId: string): void {
    this.router.navigate(['/seller/agreements/view', agreementId]);
  }

  editAgreement(agreementId: string): void {
    this.router.navigate(['/seller/agreements/edit', agreementId]);
  }
}