import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProfileService } from '../../../core/services/profile.service';
import { Customer } from '../../../core/models/user.model';

@Component({
  selector: 'app-customer-profile',
  template: `
    <div class="customer-profile">
      <div class="page-header">
        <h2><i class="fas fa-user-circle"></i> My Profile</h2>
        <p>Manage your personal information and preferences</p>
      </div>
      
      <div class="profile-form-card">
        <div class="alert alert-success" *ngIf="successMessage">
          <i class="fas fa-check-circle"></i>
          {{ successMessage }}
        </div>
        
        <div class="alert alert-danger" *ngIf="errorMessage">
          <i class="fas fa-exclamation-triangle"></i>
          {{ errorMessage }}
        </div>
        
        <form [formGroup]="profileForm" (ngSubmit)="onSubmit()">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>First Name *</label>
                <input 
                  type="text" 
                  class="form-control" 
                  formControlName="firstName"
                  [class.is-invalid]="profileForm.get('firstName')?.invalid && profileForm.get('firstName')?.touched">
                <div class="invalid-feedback" *ngIf="profileForm.get('firstName')?.invalid && profileForm.get('firstName')?.touched">
                  First name is required
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Last Name *</label>
                <input 
                  type="text" 
                  class="form-control" 
                  formControlName="lastName"
                  [class.is-invalid]="profileForm.get('lastName')?.invalid && profileForm.get('lastName')?.touched">
                <div class="invalid-feedback" *ngIf="profileForm.get('lastName')?.invalid && profileForm.get('lastName')?.touched">
                  Last name is required
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Email *</label>
                <input 
                  type="email" 
                  class="form-control" 
                  formControlName="email"
                  [class.is-invalid]="profileForm.get('email')?.invalid && profileForm.get('email')?.touched">
                <div class="invalid-feedback" *ngIf="profileForm.get('email')?.invalid && profileForm.get('email')?.touched">
                  Please enter a valid email
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Phone Number *</label>
                <input 
                  type="tel" 
                  class="form-control" 
                  formControlName="phone"
                  [class.is-invalid]="profileForm.get('phone')?.invalid && profileForm.get('phone')?.touched">
                <div class="invalid-feedback" *ngIf="profileForm.get('phone')?.invalid && profileForm.get('phone')?.touched">
                  Please enter a valid phone number
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>City</label>
                <input type="text" class="form-control" formControlName="city">
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>State</label>
                <input type="text" class="form-control" formControlName="state">
              </div>
            </div>
            <div class="col-md-12">
              <div class="form-group">
                <label>Address</label>
                <textarea class="form-control" formControlName="address" rows="3"></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Occupation</label>
                <input type="text" class="form-control" formControlName="occupation">
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Company</label>
                <input type="text" class="form-control" formControlName="company">
              </div>
            </div>
          </div>
          
          <div class="form-actions">
            <button 
              type="submit" 
              class="btn btn-primary" 
              [disabled]="profileForm.invalid || isLoading">
              <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
              <i *ngIf="!isLoading" class="fas fa-save me-2"></i>
              {{ isLoading ? 'Updating...' : 'Update Profile' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrls: ['./customer-profile.component.scss']
})
export class CustomerProfileComponent implements OnInit {
  profileForm: FormGroup;
  isLoading = false;
  successMessage = '';
  errorMessage = '';
  currentUser: Customer | null = null;

  constructor(
    private fb: FormBuilder,
    private profileService: ProfileService
  ) {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      city: [''],
      state: [''],
      address: [''],
      occupation: [''],
      company: ['']
    });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.profileService.profile$.subscribe(user => {
      if (user && user.role === 'customer') {
        this.currentUser = user as Customer;
        this.profileForm.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          city: this.currentUser.city || '',
          state: this.currentUser.state || '',
          address: this.currentUser.address || '',
          occupation: this.currentUser.occupation || '',
          company: this.currentUser.company || ''
        });
      }
    });
  }

  async onSubmit(): Promise<void> {
    if (this.profileForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';
      
      try {
        const formData = this.profileForm.value;
        const updates = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          city: formData.city,
          state: formData.state,
          address: formData.address,
          occupation: formData.occupation,
          company: formData.company
        };
        
        const success = await this.profileService.updateProfile(updates);
        
        if (success) {
          this.successMessage = 'Profile updated successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        } else {
          this.errorMessage = 'Failed to update profile. Please try again.';
        }
      } catch (error: any) {
        this.errorMessage = error.message || 'Failed to update profile. Please try again.';
      } finally {
        this.isLoading = false;
      }
    }
  }
}