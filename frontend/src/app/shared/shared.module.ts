import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Components
import { NavbarComponent } from './components/navbar/navbar.component';

// Pipes
import { IndianCurrencyPipe } from './pipes/indian-currency.pipe';

@NgModule({
  declarations: [
    NavbarComponent,
    IndianCurrencyPipe
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    NavbarComponent,
    IndianCurrencyPipe
  ]
})
export class SharedModule { }