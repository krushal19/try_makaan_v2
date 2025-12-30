import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerLayoutComponent } from './layout/customer-layout.component';
import { CustomerDashboardComponent } from './pages/dashboard/customer-dashboard.component';
import { CustomerPropertiesComponent } from './pages/properties/customer-properties.component';
import { CustomerAgreementsComponent } from './pages/agreements/customer-agreements.component';
import { CustomerFeedbackComponent } from './pages/feedback/customer-feedback.component';
import { CustomerProfileComponent } from './pages/profile/customer-profile.component';

const routes: Routes = [
  {
    path: '',
    component: CustomerLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: CustomerDashboardComponent },
      { path: 'properties', component: CustomerPropertiesComponent },
      { path: 'agreements', component: CustomerAgreementsComponent },
      { path: 'feedback', component: CustomerFeedbackComponent },
      { path: 'profile', component: CustomerProfileComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }