import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-agreement-card',
  template: `
    <div class="agreement-card">
      <div class="agreement-header">
        <div class="agreement-info">
          <h4>{{agreement.propertyTitle}}</h4>
          <p class="agreement-id">Agreement ID: {{agreement.id}}</p>
        </div>
        <span class="status-badge" [class]="'badge-' + agreement.status">
          {{agreement.status | titlecase}}
        </span>
      </div>
      
      <div class="agreement-details">
        <div class="detail-row">
          <div class="detail-item">
            <label>Landlord</label>
            <span>{{agreement.landlordName}}</span>
          </div>
          <div class="detail-item">
            <label>Monthly Rent</label>
            <span class="rent-amount">₹{{agreement.monthlyRent | number}}</span>
          </div>
        </div>
        
        <div class="detail-row">
          <div class="detail-item">
            <label>Start Date</label>
            <span>{{agreement.startDate | date}}</span>
          </div>
          <div class="detail-item">
            <label>End Date</label>
            <span>{{agreement.endDate | date}}</span>
          </div>
        </div>
        
        <div class="detail-row">
          <div class="detail-item">
            <label>Security Deposit</label>
            <span>₹{{agreement.securityDeposit | number}}</span>
          </div>
          <div class="detail-item">
            <label>Next Payment Due</label>
            <span>{{agreement.nextPaymentDate | date}}</span>
          </div>
        </div>
      </div>
      
      <div class="agreement-actions">
        <button class="btn btn-outline-primary btn-sm">
          <i class="fas fa-download"></i> Download Agreement
        </button>
        <button class="btn btn-outline-success btn-sm">
          <i class="fas fa-credit-card"></i> Pay Rent
        </button>
        <button class="btn btn-outline-info btn-sm">
          <i class="fas fa-phone"></i> Contact Landlord
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./agreement-card.component.scss']
})
export class AgreementCardComponent {
  @Input() agreement: any = {};
}