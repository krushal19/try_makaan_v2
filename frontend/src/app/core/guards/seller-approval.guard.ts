import { Injectable } from '@angular/core';
import { CanActivate, CanActivateChild, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { Seller } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class SellerApprovalGuard implements CanActivate, CanActivateChild {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this.checkSellerApproval(state.url);
  }
  
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this.checkSellerApproval(state.url);
  }
  
  private checkSellerApproval(url: string): Observable<boolean> {
    return this.authService.currentUser$.pipe(
      map(user => {
        if (!user) {
          this.router.navigate(['/auth/login']);
          return false;
        }
        
        if (user.role !== 'seller') {
          this.router.navigate(['/unauthorized']);
          return false;
        }
        
        const seller = user as Seller;
        
        if (seller.approvalStatus !== 'approved') {
          this.handleUnapprovedSeller(seller.approvalStatus, url);
          return false;
        }
        
        return true;
      })
    );
  }
  
  private handleUnapprovedSeller(status: string, attemptedUrl: string): void {
    switch (status) {
      case 'pending':
        this.router.navigate(['/seller/approval-pending']);
        break;
      case 'rejected':
        this.router.navigate(['/seller/approval-rejected']);
        break;
      case 'suspended':
        this.router.navigate(['/seller/account-suspended']);
        break;
      default:
        this.router.navigate(['/seller/approval-required']);
        break;
    }
  }
}