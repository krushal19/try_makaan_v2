import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SellerLayoutComponent } from './layout/seller-layout.component';
import { SellerDashboardComponent } from './pages/dashboard/seller-dashboard.component';
import { AddPropertyComponent } from './pages/add-property/add-property.component';
import { ManagePropertiesComponent } from './pages/manage-properties/manage-properties.component';
import { SellerAgreementsComponent } from './pages/agreements/seller-agreements.component';
import { NewAgreementComponent } from './pages/agreements/new-agreement/new-agreement.component';
import { DocumentsComponent } from './pages/documents/documents.component';
import { SellerProfileComponent } from './pages/profile/seller-profile.component';

const routes: Routes = [
  {
    path: '',
    component: SellerLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: SellerDashboardComponent },
      { path: 'add-property', component: AddPropertyComponent },
      { path: 'manage-properties', component: ManagePropertiesComponent },
      { path: 'agreements', component: SellerAgreementsComponent },
      { path: 'agreements/new', component: NewAgreementComponent },
      { path: 'documents', component: DocumentsComponent },
      { path: 'profile', component: SellerProfileComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SellerRoutingModule { }