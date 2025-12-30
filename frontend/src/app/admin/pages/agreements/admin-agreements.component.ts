import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-agreements',
  template: `
    <div class="admin-agreements">
      <h2>Agreement Management</h2>
      
      <div class="agreements-table">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Property</th>
              <th>Tenant</th>
              <th>Owner</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Rent</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let agreement of agreements">
              <td>{{agreement.property}}</td>
              <td>{{agreement.tenant}}</td>
              <td>{{agreement.owner}}</td>
              <td>{{agreement.startDate | date}}</td>
              <td>{{agreement.endDate | date}}</td>
              <td>₹{{agreement.rent | number}}</td>
              <td>
                <span class="badge" [class]="'badge-' + agreement.status">
                  {{agreement.status | titlecase}}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styleUrls: ['./admin-agreements.component.scss']
})
export class AdminAgreementsComponent implements OnInit {
  agreements = [
    {
      id: '1',
      property: '3BHK Apartment in Bandra',
      tenant: 'Rahul Sharma',
      owner: 'John Doe',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      rent: 45000,
      status: 'active'
    },
    {
      id: '2',
      property: '2BHK Flat in Andheri',
      tenant: 'Priya Patel',
      owner: 'Jane Smith',
      startDate: '2024-02-15',
      endDate: '2025-02-14',
      rent: 32000,
      status: 'active'
    }
  ];

  constructor() {}

  ngOnInit(): void {}
}