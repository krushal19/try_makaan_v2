import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { PublicRoutingModule } from './public-routing.module';
import { PublicLayoutComponent } from './layout/public-layout.component';
import { HomeComponent } from './pages/home/home.component';

@NgModule({
  declarations: [
    PublicLayoutComponent,
    HomeComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    PublicRoutingModule
  ]
})
export class PublicModule { }