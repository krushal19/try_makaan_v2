import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-customer-feedback',
  template: `
    <div class="customer-feedback">
      <div class="page-header">
        <h2><i class="fas fa-star"></i> Feedback & Reviews</h2>
        <p>Share your experience and rate properties</p>
      </div>
      
      <div class="feedback-form-card">
        <h3>Submit New Feedback</h3>
        <app-feedback-form (feedbackSubmitted)="onFeedbackSubmitted($event)"></app-feedback-form>
      </div>
      
      <div class="feedback-history">
        <h3>Your Previous Reviews</h3>
        <div class="feedback-list" *ngIf="feedbackHistory.length > 0">
          <div class="feedback-item" *ngFor="let feedback of feedbackHistory">
            <div class="feedback-header">
              <h4>{{feedback.propertyTitle}}</h4>
              <div class="rating">
                <i class="fas fa-star" *ngFor="let star of getStars(feedback.rating)"></i>
                <span>{{feedback.rating}}/5</span>
              </div>
            </div>
            <p>{{feedback.comment}}</p>
            <small class="text-muted">Submitted on {{feedback.date | date}}</small>
          </div>
        </div>
        
        <div class="empty-state" *ngIf="feedbackHistory.length === 0">
          <i class="fas fa-comment"></i>
          <p>You haven't submitted any reviews yet.</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./customer-feedback.component.scss']
})
export class CustomerFeedbackComponent implements OnInit {
  feedbackHistory: any[] = [
    {
      propertyTitle: '3BHK Apartment in Bandra',
      rating: 4,
      comment: 'Great property with excellent amenities. The location is perfect.',
      date: '2024-01-15'
    }
  ];

  constructor() {}

  ngOnInit(): void {}

  onFeedbackSubmitted(feedback: any): void {
    this.feedbackHistory.unshift({
      ...feedback,
      date: new Date().toISOString()
    });
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}