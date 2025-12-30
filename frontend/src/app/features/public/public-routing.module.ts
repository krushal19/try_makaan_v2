import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicLayoutComponent } from './layout/public-layout.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'home', component: HomeComponent },
      { path: 'about', component: HomeComponent }, // Temporary redirect
      { path: 'contact', component: HomeComponent }, // Temporary redirect
      { path: 'properties', component: HomeComponent }, // Temporary redirect
      { path: 'property-detail/:id', component: HomeComponent } // Temporary redirect
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }