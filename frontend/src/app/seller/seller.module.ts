import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { SellerRoutingModule } from './seller-routing.module';
import { SharedModule } from '../shared/shared.module';

// Layout
import { SellerLayoutComponent } from './layout/seller-layout.component';

// Pages
import { SellerDashboardComponent } from './pages/dashboard/seller-dashboard.component';
import { AddPropertyComponent } from './pages/add-property/add-property.component';
import { ManagePropertiesComponent } from './pages/manage-properties/manage-properties.component';
import { SellerAgreementsComponent } from './pages/agreements/seller-agreements.component';
import { NewAgreementComponent } from './pages/agreements/new-agreement/new-agreement.component';
import { DocumentsComponent } from './pages/documents/documents.component';
import { SellerProfileComponent } from './pages/profile/seller-profile.component';

// Components
import { PropertyFormComponent } from './components/property-form/property-form.component';
import { PropertyListComponent } from './components/property-list/property-list.component';
import { DocumentUploadComponent } from './components/document-upload/document-upload.component';

// Services
import { SellerDataService } from './services/seller-data.service';
import { PropertyManagementService } from './services/property-management.service';

@NgModule({
  declarations: [
    // Layout
    SellerLayoutComponent,
    
    // Pages
    SellerDashboardComponent,
    AddPropertyComponent,
    ManagePropertiesComponent,
    SellerAgreementsComponent,
    NewAgreementComponent,
    DocumentsComponent,
    SellerProfileComponent,
    
    // Components
    PropertyFormComponent,
    PropertyListComponent,
    DocumentUploadComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    SellerRoutingModule,
    SharedModule
  ],
  providers: [
    SellerDataService,
    PropertyManagementService
  ]
})
export class SellerModule { }