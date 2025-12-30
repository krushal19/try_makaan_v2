import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-approval-card',
  template: `
    <div class="approval-card">
      <div class="card-header">
        <h5>{{seller.name}}</h5>
        <span class="badge badge-warning">Pending Approval</span>
      </div>
      <div class="card-body">
        <p><strong>Business:</strong> {{seller.businessName}}</p>
        <p><strong>Email:</strong> {{seller.email}}</p>
        <p><strong>Phone:</strong> {{seller.phone}}</p>
        <p><strong>Applied:</strong> {{seller.appliedDate | date}}</p>
      </div>
      <div class="card-actions">
        <button class="btn btn-success me-2" (click)="approve.emit(seller.id)">
          <i class="fas fa-check"></i> Approve
        </button>
        <button class="btn btn-danger" (click)="reject.emit(seller.id)">
          <i class="fas fa-times"></i> Reject
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./approval-card.component.scss']
})
export class ApprovalCardComponent {
  @Input() seller: any;
  @Output() approve = new EventEmitter<string>();
  @Output() reject = new EventEmitter<string>();
}