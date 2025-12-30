import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.scss']
})
export class AdminLoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  error = '';
  showPassword = false;
  currentYear = new Date().getFullYear();
  
  constructor(
    private fb: FormBuilder,
    private adminAuthService: AdminAuthService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.initializeForm();
    this.checkExistingSession();
  }
  
  private initializeForm(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }
  
  private async checkExistingSession(): Promise<void> {
    const isAuthenticated = await this.adminAuthService.isAuthenticated();
    if (isAuthenticated) {
      this.router.navigate(['/admin/dashboard']);
    }
  }
  
  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched();
      return;
    }
    
    this.loading = true;
    this.error = '';
    
    try {
      const { username, password } = this.loginForm.value;
      const success = await this.adminAuthService.login(username, password);
      
      if (success) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.error = 'Invalid username or password';
      }
    } catch (error) {
      this.error = 'Login failed. Please try again.';
      console.error('Login error:', error);
    } finally {
      this.loading = false;
    }
  }
  
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
  
  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }
  
  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}