import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-property-table',
  template: `
    <div class="property-table">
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
              <button class="btn btn-sm btn-outline-primary me-2" (click)="viewProperty.emit(property.id)">
                View
              </button>
              <button class="btn btn-sm btn-outline-danger" (click)="removeProperty.emit(property.id)">
                Remove
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styleUrls: ['./property-table.component.scss']
})
export class PropertyTableComponent {
  @Input() properties: any[] = [];
  @Output() viewProperty = new EventEmitter<string>();
  @Output() removeProperty = new EventEmitter<string>();
}