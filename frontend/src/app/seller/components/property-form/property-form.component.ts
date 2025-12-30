import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-property-form',
  template: `
    <form [formGroup]="propertyForm" (ngSubmit)="onSubmit()">
      <div class="row">
        <div class="col-md-6">
          <div class="form-group">
            <label>Property Title *</label>
            <input type="text" class="form-control" formControlName="title">
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label>Property Type *</label>
            <select class="form-control" formControlName="type">
              <option value="">Select Type</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
            </select>
          </div>
        </div>
      </div>
      
      <div class="form-actions">
        <button type="submit" class="btn btn-primary" [disabled]="propertyForm.invalid">
          {{submitText}}
        </button>
      </div>
    </form>
  `,
  styleUrls: ['./property-form.component.scss']
})
export class PropertyFormComponent implements OnInit {
  @Input() initialData: any = null;
  @Input() submitText: string = 'Save Property';
  @Output() formSubmit = new EventEmitter<any>();

  propertyForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.propertyForm = this.fb.group({
      title: ['', Validators.required],
      type: ['', Validators.required],
      price: ['', Validators.required],
      area: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.initialData) {
      this.propertyForm.patchValue(this.initialData);
    }
  }

  onSubmit(): void {
    if (this.propertyForm.valid) {
      this.formSubmit.emit(this.propertyForm.value);
    }
  }
}