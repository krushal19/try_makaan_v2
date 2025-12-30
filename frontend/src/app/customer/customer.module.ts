import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { CustomerRoutingModule } from './customer-routing.module';
import { SharedModule } from '../shared/shared.module';

// Layout
import { CustomerLayoutComponent } from './layout/customer-layout.component';

// Pages
import { CustomerDashboardComponent } from './pages/dashboard/customer-dashboard.component';
import { CustomerPropertiesComponent } from './pages/properties/customer-properties.component';
import { CustomerAgreementsComponent } from './pages/agreements/customer-agreements.component';
import { CustomerFeedbackComponent } from './pages/feedback/customer-feedback.component';
import { CustomerProfileComponent } from './pages/profile/customer-profile.component';

// Components
import { PropertyCardComponent } from './components/property-card/property-card.component';
import { AgreementCardComponent } from './components/agreement-card/agreement-card.component';
import { FeedbackFormComponent } from './components/feedback-form/feedback-form.component';

// Services
import { CustomerDataService } from './services/customer-data.service';

@NgModule({
  declarations: [
    // Layout
    CustomerLayoutComponent,
    
    // Pages
    CustomerDashboardComponent,
    CustomerPropertiesComponent,
    CustomerAgreementsComponent,
    CustomerFeedbackComponent,
    CustomerProfileComponent,
    
    // Components
    PropertyCardComponent,
    AgreementCardComponent,
    FeedbackFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    CustomerRoutingModule,
    SharedModule
  ],
  providers: [
    CustomerDataService
  ]
})
export class CustomerModule { }