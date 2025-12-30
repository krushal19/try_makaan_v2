import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AdminRoutingModule } from './admin-routing.module';
import { SharedModule } from '../shared/shared.module';

// Layout
import { AdminLayoutComponent } from './layout/admin-layout.component';

// Pages
import { AdminLoginComponent } from './pages/login/admin-login.component';
import { AdminDashboardComponent } from './pages/dashboard/admin-dashboard.component';
import { UserManagementComponent } from './pages/users/user-management.component';
import { UserPasswordComponent } from './pages/user-password/user-password.component';
import { AdminPropertiesComponent } from './pages/properties/admin-properties.component';
import { AdminAgreementsComponent } from './pages/agreements/admin-agreements.component';

// Components
import { UserTableComponent } from './components/user-table/user-table.component';
import { ApprovalCardComponent } from './components/approval-card/approval-card.component';
import { StatsWidgetComponent } from './components/stats-widget/stats-widget.component';
import { PropertyTableComponent } from './components/property-table/property-table.component';

// Services
import { AdminAuthService } from './services/admin-auth.service';
import { UserManagementService } from './services/user-management.service';
import { SellerApprovalService } from './services/seller-approval.service';

@NgModule({
  declarations: [
    // Layout
    AdminLayoutComponent,
    
    // Pages
    AdminLoginComponent,
    AdminDashboardComponent,
    UserManagementComponent,
    UserPasswordComponent,
    AdminPropertiesComponent,
    AdminAgreementsComponent,
    
    // Components
    UserTableComponent,
    ApprovalCardComponent,
    StatsWidgetComponent,
    PropertyTableComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    AdminRoutingModule,
    SharedModule
  ],
  providers: [
    AdminAuthService,
    UserManagementService,
    SellerApprovalService
  ]
})
export class AdminModule { }