import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PropertyManagementService } from '../../../services/property-management.service';
import { SellerDataService } from '../../../services/seller-data.service';

@Component({
  selector: 'app-new-agreement',
  templateUrl: './new-agreement.component.html',
  styleUrls: ['./new-agreement.component.scss']
})
export class NewAgreementComponent implements OnInit {
  agreementForm: FormGroup;
  properties: any[] = [];
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private propertyService: PropertyManagementService,
    private sellerService: SellerDataService
  ) {
    this.agreementForm = this.fb.group({
      propertyId: ['', Validators.required],
      tenantName: ['', [Validators.required, Validators.minLength(2)]],
      tenantEmail: ['', [Validators.required, Validators.email]],
      tenantPhone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      monthlyRent: ['', [Validators.required, Validators.min(1000)]],
      securityDeposit: ['', [Validators.required, Validators.min(0)]],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      agreementType: ['rental', Validators.required],
      terms: ['', [Validators.required, Validators.minLength(50)]]
    });
  }

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties(): void {
    this.propertyService.getSellerProperties().subscribe({
      next: (properties) => {
        // Filter only available properties
        this.properties = properties.filter(p => p.status === 'for_rent' || p.status === 'for_sale');
      },
      error: (error) => {
        console.error('Error loading properties:', error);
      }
    });
  }

  async onSubmit(): Promise<void> {
    if (this.agreementForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      try {
        const formData = this.agreementForm.value;
        const selectedProperty = this.properties.find(p => p.id === formData.propertyId);
        
        const agreementData = {
          id: this.generateId(),
          propertyId: formData.propertyId,
          propertyTitle: selectedProperty?.title || 'Unknown Property',
          tenantName: formData.tenantName,
          tenantEmail: formData.tenantEmail,
          tenantPhone: formData.tenantPhone,
          monthlyRent: Number(formData.monthlyRent),
          securityDeposit: Number(formData.securityDeposit),
          startDate: formData.startDate,
          endDate: formData.endDate,
          agreementType: formData.agreementType,
          terms: formData.terms,
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        };

        // Save agreement (in a real app, this would be an API call)
        await this.sellerService.createAgreement(agreementData);
        
        this.successMessage = 'Agreement created successfully!';
        setTimeout(() => {
          this.router.navigate(['/seller/agreements']);
        }, 2000);

      } catch (error: any) {
        this.errorMessage = error.message || 'Failed to create agreement. Please try again.';
      } finally {
        this.isLoading = false;
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/seller/agreements']);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}