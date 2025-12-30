import { Component, OnInit } from '@angular/core';
import { CustomerDataService } from '../../services/customer-data.service';

@Component({
  selector: 'app-customer-agreements',
  template: `
    <div class="customer-agreements">
      <div class="page-header">
        <h2><i class="fas fa-file-contract"></i> My Agreements</h2>
        <p>View and manage your rental agreements</p>
      </div>
      
      <div class="agreements-list" *ngIf="agreements.length > 0">
        <app-agreement-card 
          *ngFor="let agreement of agreements" 
          [agreement]="agreement">
        </app-agreement-card>
      </div>
      
      <div class="empty-state" *ngIf="agreements.length === 0">
        <i class="fas fa-file-contract"></i>
        <h3>No Agreements Found</h3>
        <p>You don't have any rental agreements yet.</p>
        <button class="btn btn-primary" routerLink="/properties">
          Find Properties to Rent
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./customer-agreements.component.scss']
})
export class CustomerAgreementsComponent implements OnInit {
  agreements: any[] = [];

  constructor(private customerService: CustomerDataService) {}

  ngOnInit(): void {
    this.loadAgreements();
  }

  loadAgreements(): void {
    this.customerService.getAgreements().subscribe(agreements => {
      this.agreements = agreements;
    });
  }
}