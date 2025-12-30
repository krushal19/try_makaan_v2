import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback-form',
  template: `
    <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()">
      <div class="form-group">
        <label>Property *</label>
        <select class="form-control" formControlName="propertyId">
          <option value="">Select a property you've rented</option>
          <option value="1">3BHK Apartment in Bandra</option>
          <option value="2">2BHK Flat in Andheri</option>
        </select>
      </div>
      
      <div class="form-group">
        <label>Rating *</label>
        <div class="rating-input">
          <button 
            type="button"
            class="star-btn"
            *ngFor="let star of stars; let i = index"
            [class.active]="i < selectedRating"
            (click)="setRating(i + 1)">
            <i class="fas fa-star"></i>
          </button>
          <span class="rating-text">{{getRatingText()}}</span>
        </div>
      </div>
      
      <div class="form-group">
        <label>Your Review *</label>
        <textarea 
          class="form-control" 
          formControlName="comment"
          rows="4"
          placeholder="Share your experience with this property..."></textarea>
      </div>
      
      <div class="form-group">
        <div class="form-check">
          <input 
            type="checkbox" 
            class="form-check-input" 
            id="recommend"
            formControlName="wouldRecommend">
          <label class="form-check-label" for="recommend">
            I would recommend this property to others
          </label>
        </div>
      </div>
      
      <div class="form-actions">
        <button type="submit" class="btn btn-primary" [disabled]="feedbackForm.invalid">
          <i class="fas fa-paper-plane"></i> Submit Review
        </button>
      </div>
    </form>
  `,
  styleUrls: ['./feedback-form.component.scss']
})
export class FeedbackFormComponent {
  @Output() feedbackSubmitted = new EventEmitter<any>();
  
  feedbackForm: FormGroup;
  stars = Array(5).fill(0);
  selectedRating = 0;

  constructor(private fb: FormBuilder) {
    this.feedbackForm = this.fb.group({
      propertyId: ['', Validators.required],
      rating: [0, [Validators.required, Validators.min(1)]],
      comment: ['', [Validators.required, Validators.minLength(10)]],
      wouldRecommend: [false]
    });
  }

  setRating(rating: number): void {
    this.selectedRating = rating;
    this.feedbackForm.patchValue({ rating });
  }

  getRatingText(): string {
    const texts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    return texts[this.selectedRating] || '';
  }

  onSubmit(): void {
    if (this.feedbackForm.valid) {
      const feedback = {
        ...this.feedbackForm.value,
        propertyTitle: this.getPropertyTitle(this.feedbackForm.value.propertyId)
      };
      this.feedbackSubmitted.emit(feedback);
      this.feedbackForm.reset();
      this.selectedRating = 0;
    }
  }

  private getPropertyTitle(propertyId: string): string {
    const properties: any = {
      '1': '3BHK Apartment in Bandra',
      '2': '2BHK Flat in Andheri'
    };
    return properties[propertyId] || 'Unknown Property';
  }
}