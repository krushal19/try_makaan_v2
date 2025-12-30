import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PropertyManagementService } from '../../services/property-management.service';
import { CurrencyService } from '../../../core/services/currency.service';
import { Property } from '../../../core/models/property.model';

@Component({
  selector: 'app-add-property',
  templateUrl: './add-property.component.html',
  styleUrls: ['./add-property.component.scss']
})
export class AddPropertyComponent implements OnInit {
  propertyForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  propertyTypes = [
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'villa', label: 'Villa' },
    { value: 'office', label: 'Office' },
    { value: 'shop', label: 'Shop' },
    { value: 'plot', label: 'Plot' }
  ];

  propertyCategories = [
    { value: 'residential', label: 'Residential' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'industrial', label: 'Industrial' }
  ];

  propertyStatuses = [
    { value: 'for_sale', label: 'For Sale' },
    { value: 'for_rent', label: 'For Rent' }
  ];

  furnishingStatuses = [
    { value: 'furnished', label: 'Furnished' },
    { value: 'semi_furnished', label: 'Semi Furnished' },
    { value: 'unfurnished', label: 'Unfurnished' }
  ];

  cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'];

  constructor(
    private fb: FormBuilder,
    public router: Router,
    private propertyService: PropertyManagementService,
    private currencyService: CurrencyService
  ) {
    this.propertyForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(10)]],
      description: ['', [Validators.required, Validators.minLength(50)]],
      type: ['', Validators.required],
      category: ['residential', Validators.required],
      status: ['for_sale', Validators.required],
      price: ['', [Validators.required, Validators.min(1000)]],
      propertyArea: ['', [Validators.required, Validators.min(100)]],
      bedrooms: [''],
      bathrooms: [''],
      furnishingStatus: ['unfurnished', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      area: ['', Validators.required],
      city: ['', Validators.required],
      state: ['Maharashtra', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      features: [''],
      amenities: ['']
    });
  }

  ngOnInit(): void {}

  async onSubmit(): Promise<void> {
    if (this.propertyForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.successMessage = '';

      try {
        const formData = this.propertyForm.value;
        
        const propertyData: Omit<Property, 'id' | 'createdAt' | 'updatedAt' | 'views' | 'inquiries' | 'favorites'> = {
          sellerId: '', // Will be set by the service
          title: formData.title,
          description: formData.description,
          price: Number(formData.price),
          currency: 'INR',
          priceType: 'total',
          type: formData.type,
          status: formData.status,
          category: formData.category,
          address: formData.address,
          area: formData.area,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          bedrooms: formData.bedrooms ? Number(formData.bedrooms) : undefined,
          bathrooms: formData.bathrooms ? Number(formData.bathrooms) : undefined,
          propertyArea: Number(formData.propertyArea),
          areaUnit: 'sqft',
          furnishingStatus: formData.furnishingStatus,
          features: formData.features ? formData.features.split(',').map((f: string) => f.trim()) : [],
          amenities: formData.amenities ? formData.amenities.split(',').map((a: string) => a.trim()) : [],
          images: [], // Will be handled separately
          documents: [],
          isVerified: false
        };

        const newProperty = await this.propertyService.addProperty(propertyData);
        
        this.successMessage = 'Property added successfully!';
        setTimeout(() => {
          this.router.navigate(['/seller/manage-properties']);
        }, 2000);

      } catch (error: any) {
        this.errorMessage = error.message || 'Failed to add property. Please try again.';
      } finally {
        this.isSubmitting = false;
      }
    }
  }

  formatCurrency(value: number): string {
    return this.currencyService.formatIndianCurrency(value);
  }
}