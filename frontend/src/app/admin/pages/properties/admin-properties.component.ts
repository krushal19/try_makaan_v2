import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-properties',
  template: `
    <div class="admin-properties">
      <h2>Property Management</h2>
      
      <div class="properties-table">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Owner</th>
              <th>Type</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let property of properties">
              <td>{{property.title}}</td>
              <td>{{property.owner}}</td>
              <td>{{property.type}}</td>
              <td>₹{{property.price | number}}</td>
              <td>
                <span class="badge" [class]="'badge-' + property.status">
                  {{property.status | titlecase}}
                </span>
              </td>
              <td>
                <button class="btn btn-sm btn-outline-primary me-2">View</button>
                <button class="btn btn-sm btn-outline-danger">Remove</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styleUrls: ['./admin-properties.component.scss']
})
export class AdminPropertiesComponent implements OnInit {
  properties = [
    {
      id: '1',
      title: '3BHK Apartment in Bandra',
      owner: 'John Doe',
      type: 'Apartment',
      price: 4500000,
      status: 'active'
    },
    {
      id: '2',
      title: '2BHK Flat in Andheri',
      owner: 'Jane Smith',
      type: 'Apartment',
      price: 3200000,
      status: 'rented'
    }
  ];

  constructor() {}

  ngOnInit(): void {}
}