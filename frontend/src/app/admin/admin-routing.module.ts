import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLoginComponent } from './pages/login/admin-login.component';
import { AdminLayoutComponent } from './layout/admin-layout.component';
import { AdminDashboardComponent } from './pages/dashboard/admin-dashboard.component';
import { UserManagementComponent } from './pages/users/user-management.component';
import { UserPasswordComponent } from './pages/user-password/user-password.component';
import { AdminPropertiesComponent } from './pages/properties/admin-properties.component';
import { AdminAgreementsComponent } from './pages/agreements/admin-agreements.component';

const routes: Routes = [
  { path: 'login', component: AdminLoginComponent },
  {
    path: 'dashboard',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'users', component: UserManagementComponent },
      { path: 'user-password', component: UserPasswordComponent },
      { path: 'properties', component: AdminPropertiesComponent },
      { path: 'agreements', component: AdminAgreementsComponent }
    ]
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }