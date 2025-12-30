import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Guards
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';
import { AdminGuard } from './guards/admin.guard';
import { SellerApprovalGuard } from './guards/seller-approval.guard';

// Services
import { AuthService } from './services/auth.service';
import { StorageService } from './services/storage.service';
import { CurrencyService } from './services/currency.service';

@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    // Guards
    AuthGuard,
    RoleGuard,
    AdminGuard,
    SellerApprovalGuard,
    
    // Services
    AuthService,
    StorageService,
    CurrencyService
  ]
})
export class CoreModule { }