import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-property-list',
  template: `
    <div class="property-list">
      <div class="property-item" *ngFor="let property of properties">
        <div class="property-info">
          <h4>{{property.title}}</h4>
          <p>{{property.city}} • {{property.type}} • ₹{{property.price | number}}</p>
        </div>
        <div class="property-actions">
          <button class="btn btn-sm btn-outline-primary" (click)="editProperty.emit(property)">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger" (click)="deleteProperty.emit(property.id)">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./property-list.component.scss']
})
export class PropertyListComponent {
  @Input() properties: any[] = [];
  @Output() editProperty = new EventEmitter<any>();
  @Output() deleteProperty = new EventEmitter<string>();
}