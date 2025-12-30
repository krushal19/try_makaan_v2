import { Component, Input } from '@angular/core';
import { CurrencyService } from '../../../core/services/currency.service';

@Component({
  selector: 'app-property-card',
  template: `
    <div class="property-card">
      <div class="property-image">
        <img [src]="property.images?.[0] || '/assets/images/default-property.jpg'" 
             [alt]="property.title">
        <div class="property-badge" *ngIf="property.featured">
          <i class="fas fa-star"></i> Featured
        </div>
        <div class="property-actions">
          <button class="action-btn favorite" [class.active]="property.isFavorite">
            <i class="fas fa-heart"></i>
          </button>
          <button class="action-btn share">
            <i class="fas fa-share"></i>
          </button>
        </div>
      </div>
      
      <div class="property-content">
        <h4>{{property.title}}</h4>
        <p class="property-location">
          <i class="fas fa-map-marker-alt"></i> {{property.city}}
        </p>
        <div class="property-details">
          <span><i class="fas fa-bed"></i> {{property.bedrooms}} BHK</span>
          <span><i class="fas fa-bath"></i> {{property.bathrooms}} Bath</span>
          <span><i class="fas fa-ruler-combined"></i> {{property.area}} sq ft</span>
        </div>
        <div class="property-price">
          {{formatCurrency(property.price)}}
        </div>
        <div class="property-footer">
          <button class="btn btn-outline-primary btn-sm">
            <i class="fas fa-eye"></i> View Details
          </button>
          <button class="btn btn-primary btn-sm">
            <i class="fas fa-phone"></i> Contact
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./property-card.component.scss']
})
export class PropertyCardComponent {
  @Input() property: any = {};

  constructor(private currencyService: CurrencyService) {}

  formatCurrency(value: number): string {
    return this.currencyService.formatIndianCurrency(value);
  }
}