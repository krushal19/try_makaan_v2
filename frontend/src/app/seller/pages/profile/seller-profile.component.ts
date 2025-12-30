import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-seller-profile',
  template: `
    <div class="profile-container">
      <div class="page-header">
        <h2><i class="fas fa-user-circle"></i> Seller Profile</h2>
        <p>Manage your business profile and settings</p>
      </div>
      
      <div class="profile-form-card">
        <form [formGroup]="profileForm" (ngSubmit)="onSubmit()">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Business Name *</label>
                <input type="text" class="form-control" formControlName="businessName">
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Contact Person *</label>
                <input type="text" class="form-control" formControlName="contactPerson">
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Email *</label>
                <input type="email" class="form-control" formControlName="email">
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Phone *</label>
                <input type="tel" class="form-control" formControlName="phone">
              </div>
            </div>
            <div class="col-md-12">
              <div class="form-group">
                <label>Business Address</label>
                <textarea class="form-control" formControlName="address" rows="3"></textarea>
              </div>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="submit" class="btn btn-primary" [disabled]="profileForm.invalid">
              <i class="fas fa-save"></i> Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrls: ['./seller-profile.component.scss']
})
export class SellerProfileComponent implements OnInit {
  profileForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      businessName: ['', Validators.required],
      contactPerson: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['']
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.profileForm.valid) {
      console.log('Profile updated:', this.profileForm.value);
    }
  }
}