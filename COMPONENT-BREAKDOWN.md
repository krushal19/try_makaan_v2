# Component Breakdown - Real Estate Angular Application

## 1. Shared Components (Reusable across features)

### MakaanHeaderComponent
```typescript
@Component({
  selector: 'app-makaan-header',
  templateUrl: './makaan-header.component.html',
  styleUrls: ['./makaan-header.component.scss']
})
export class MakaanHeaderComponent implements OnInit {
  @Input() isAuthenticated: boolean = false;
  @Input() user: User | null = null;
  @Input() showSearch: boolean = true;
  
  navigationItems = [
    { label: 'Home', route: '/', roles: ['public', 'customer', 'seller', 'admin'] },
    { label: 'Properties', route: '/properties', roles: ['public', 'customer', 'seller', 'admin'] },
    { label: 'About', route: '/about', roles: ['public', 'customer', 'seller', 'admin'] },
    { label: 'Contact', route: '/contact', roles: ['public', 'customer', 'seller', 'admin'] }
  ];
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  onLogout(): void {
    this.authService.logout();
  }
  
  hasAccess(roles: string[]): boolean {
    return this.authService.hasAnyRole(roles);
  }
}
```

### PropertyCardComponent
```typescript
@Component({
  selector: 'app-property-card',
  templateUrl: './property-card.component.html',
  styleUrls: ['./property-card.component.scss']
})
export class PropertyCardComponent {
  @Input() property!: Property;
  @Input() showActions: boolean = true;
  @Input() layout: 'grid' | 'list' = 'grid';
  @Output() favoriteToggle = new EventEmitter<string>();
  @Output() contactSeller = new EventEmitter<string>();
  @Output() viewDetails = new EventEmitter<string>();
  
  get primaryImage(): string {
    return this.property.images?.[0]?.url || '/assets/images/placeholders/property.jpg';
  }
  
  get formattedPrice(): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: this.property.currency || 'USD'
    }).format(this.property.price);
  }
  
  onFavoriteClick(event: Event): void {
    event.stopPropagation();
    this.favoriteToggle.emit(this.property.id);
  }
  
  onContactClick(event: Event): void {
    event.stopPropagation();
    this.contactSeller.emit(this.property.id);
  }
  
  onCardClick(): void {
    this.viewDetails.emit(this.property.id);
  }
}
```

### SearchFilterComponent
```typescript
@Component({
  selector: 'app-search-filter',
  templateUrl: './search-filter.component.html',
  styleUrls: ['./search-filter.component.scss']
})
export class SearchFilterComponent implements OnInit {
  @Input() initialFilters: PropertyFilters = {};
  @Output() filtersChange = new EventEmitter<PropertyFilters>();
  @Output() search = new EventEmitter<PropertyFilters>();
  
  filterForm!: FormGroup;
  propertyTypes = Object.values(PropertyType);
  propertyStatuses = Object.values(PropertyStatus);
  
  constructor(private fb: FormBuilder) {}
  
  ngOnInit(): void {
    this.initializeForm();
    this.setupFormSubscription();
  }
  
  private initializeForm(): void {
    this.filterForm = this.fb.group({
      search: [this.initialFilters.search || ''],
      type: [this.initialFilters.type || ''],
      status: [this.initialFilters.status || ''],
      priceMin: [this.initialFilters.priceRange?.min || null],
      priceMax: [this.initialFilters.priceRange?.max || null],
      location: [this.initialFilters.location || ''],
      bedrooms: [this.initialFilters.bedrooms || null],
      bathrooms: [this.initialFilters.bathrooms || null]
    });
  }
  
  private setupFormSubscription(): void {
    this.filterForm.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(values => {
      const filters = this.mapFormToFilters(values);
      this.filtersChange.emit(filters);
    });
  }
  
  onSearch(): void {
    const filters = this.mapFormToFilters(this.filterForm.value);
    this.search.emit(filters);
  }
  
  onReset(): void {
    this.filterForm.reset();
  }
  
  private mapFormToFilters(formValue: any): PropertyFilters {
    return {
      search: formValue.search || undefined,
      type: formValue.type || undefined,
      status: formValue.status || undefined,
      priceRange: (formValue.priceMin || formValue.priceMax) ? {
        min: formValue.priceMin || 0,
        max: formValue.priceMax || Number.MAX_SAFE_INTEGER
      } : undefined,
      location: formValue.location || undefined,
      bedrooms: formValue.bedrooms || undefined,
      bathrooms: formValue.bathrooms || undefined
    };
  }
}
```

## 2. Public Feature Components

### HomeComponent
```typescript
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredProperties: Property[] = [];
  propertyTypes = [
    { name: 'Apartment', icon: 'icon-apartment.png', count: 123 },
    { name: 'Villa', icon: 'icon-villa.png', count: 89 },
    { name: 'House', icon: 'icon-house.png', count: 156 },
    { name: 'Office', icon: 'icon-housing.png', count: 67 }
  ];
  
  testimonials: Testimonial[] = [];
  
  constructor(
    private propertyService: PropertyService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadFeaturedProperties();
    this.loadTestimonials();
  }
  
  private loadFeaturedProperties(): void {
    this.propertyService.getFeaturedProperties(6).subscribe({
      next: (properties) => this.featuredProperties = properties,
      error: (error) => console.error('Error loading featured properties:', error)
    });
  }
  
  private loadTestimonials(): void {
    // Load testimonials from service
  }
  
  onSearchSubmit(filters: PropertyFilters): void {
    this.router.navigate(['/properties'], { queryParams: filters });
  }
  
  onPropertyTypeClick(type: string): void {
    this.router.navigate(['/properties'], { queryParams: { type } });
  }
}
```

### PropertiesComponent
```typescript
@Component({
  selector: 'app-properties',
  templateUrl: './properties.component.html',
  styleUrls: ['./properties.component.scss']
})
export class PropertiesComponent implements OnInit, OnDestroy {
  properties: Property[] = [];
  filters: PropertyFilters = {};
  pagination: Pagination = { page: 1, limit: 12, total: 0 };
  loading = false;
  viewMode: 'grid' | 'list' = 'grid';
  sortBy: 'price' | 'date' | 'popularity' = 'date';
  sortOrder: 'asc' | 'desc' = 'desc';
  
  private destroy$ = new Subject<void>();
  
  constructor(
    private propertyService: PropertyService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.initializeFiltersFromQuery();
    this.loadProperties();
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  private initializeFiltersFromQuery(): void {
    this.route.queryParams.pipe(
      takeUntil(this.destroy$)
    ).subscribe(params => {
      this.filters = {
        search: params['search'] || undefined,
        type: params['type'] || undefined,
        status: params['status'] || undefined,
        location: params['location'] || undefined,
        bedrooms: params['bedrooms'] ? +params['bedrooms'] : undefined,
        bathrooms: params['bathrooms'] ? +params['bathrooms'] : undefined,
        priceRange: (params['priceMin'] || params['priceMax']) ? {
          min: params['priceMin'] ? +params['priceMin'] : 0,
          max: params['priceMax'] ? +params['priceMax'] : Number.MAX_SAFE_INTEGER
        } : undefined
      };
      this.loadProperties();
    });
  }
  
  private loadProperties(): void {
    this.loading = true;
    this.propertyService.getProperties(this.filters, this.pagination, {
      sortBy: this.sortBy,
      sortOrder: this.sortOrder
    }).subscribe({
      next: (response) => {
        this.properties = response.data;
        this.pagination.total = response.total;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading properties:', error);
        this.loading = false;
      }
    });
  }
  
  onFiltersChange(filters: PropertyFilters): void {
    this.filters = filters;
    this.pagination.page = 1;
    this.updateQueryParams();
    this.loadProperties();
  }
  
  onPageChange(page: number): void {
    this.pagination.page = page;
    this.loadProperties();
  }
  
  onSortChange(sortBy: string, sortOrder: string): void {
    this.sortBy = sortBy as any;
    this.sortOrder = sortOrder as any;
    this.loadProperties();
  }
  
  onViewModeChange(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }
  
  private updateQueryParams(): void {
    const queryParams: any = {};
    
    if (this.filters.search) queryParams.search = this.filters.search;
    if (this.filters.type) queryParams.type = this.filters.type;
    if (this.filters.status) queryParams.status = this.filters.status;
    if (this.filters.location) queryParams.location = this.filters.location;
    if (this.filters.bedrooms) queryParams.bedrooms = this.filters.bedrooms;
    if (this.filters.bathrooms) queryParams.bathrooms = this.filters.bathrooms;
    if (this.filters.priceRange?.min) queryParams.priceMin = this.filters.priceRange.min;
    if (this.filters.priceRange?.max && this.filters.priceRange.max !== Number.MAX_SAFE_INTEGER) {
      queryParams.priceMax = this.filters.priceRange.max;
    }
    
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'replace'
    });
  }
}
```

## 3. Customer Feature Components

### CustomerDashboardComponent
```typescript
@Component({
  selector: 'app-customer-dashboard',
  templateUrl: './customer-dashboard.component.html',
  styleUrls: ['./customer-dashboard.component.scss']
})
export class CustomerDashboardComponent implements OnInit {
  stats = {
    favoriteProperties: 0,
    activeInquiries: 0,
    viewedProperties: 0,
    savedSearches: 0
  };
  
  recentActivities: Activity[] = [];
  recommendedProperties: Property[] = [];
  
  constructor(
    private customerService: CustomerService,
    private propertyService: PropertyService
  ) {}
  
  ngOnInit(): void {
    this.loadDashboardData();
  }
  
  private loadDashboardData(): void {
    forkJoin({
      stats: this.customerService.getStats(),
      activities: this.customerService.getRecentActivities(),
      recommendations: this.propertyService.getRecommendations()
    }).subscribe({
      next: (data) => {
        this.stats = data.stats;
        this.recentActivities = data.activities;
        this.recommendedProperties = data.recommendations;
      },
      error: (error) => console.error('Error loading dashboard data:', error)
    });
  }
}
```

### FavoritesComponent
```typescript
@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent implements OnInit {
  favoriteProperties: Property[] = [];
  loading = false;
  
  constructor(
    private customerService: CustomerService,
    private notificationService: NotificationService
  ) {}
  
  ngOnInit(): void {
    this.loadFavorites();
  }
  
  private loadFavorites(): void {
    this.loading = true;
    this.customerService.getFavoriteProperties().subscribe({
      next: (properties) => {
        this.favoriteProperties = properties;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading favorites:', error);
        this.loading = false;
      }
    });
  }
  
  onRemoveFavorite(propertyId: string): void {
    this.customerService.removeFavorite(propertyId).subscribe({
      next: () => {
        this.favoriteProperties = this.favoriteProperties.filter(p => p.id !== propertyId);
        this.notificationService.showSuccess('Property removed from favorites');
      },
      error: (error) => {
        console.error('Error removing favorite:', error);
        this.notificationService.showError('Failed to remove favorite');
      }
    });
  }
}
```

## 4. Seller Feature Components

### SellerDashboardComponent
```typescript
@Component({
  selector: 'app-seller-dashboard',
  templateUrl: './seller-dashboard.component.html',
  styleUrls: ['./seller-dashboard.component.scss']
})
export class SellerDashboardComponent implements OnInit {
  stats = {
    totalProperties: 0,
    activeListings: 0,
    totalViews: 0,
    totalInquiries: 0,
    averagePrice: 0
  };
  
  recentInquiries: Inquiry[] = [];
  performanceData: ChartData[] = [];
  topProperties: Property[] = [];
  
  constructor(
    private sellerService: SellerService,
    private analyticsService: AnalyticsService
  ) {}
  
  ngOnInit(): void {
    this.loadDashboardData();
  }
  
  private loadDashboardData(): void {
    forkJoin({
      stats: this.sellerService.getStats(),
      inquiries: this.sellerService.getRecentInquiries(5),
      performance: this.analyticsService.getPerformanceData(30),
      topProperties: this.sellerService.getTopPerformingProperties(3)
    }).subscribe({
      next: (data) => {
        this.stats = data.stats;
        this.recentInquiries = data.inquiries;
        this.performanceData = data.performance;
        this.topProperties = data.topProperties;
      },
      error: (error) => console.error('Error loading dashboard data:', error)
    });
  }
}
```

### PropertyFormComponent
```typescript
@Component({
  selector: 'app-property-form',
  templateUrl: './property-form.component.html',
  styleUrls: ['./property-form.component.scss']
})
export class PropertyFormComponent implements OnInit {
  @Input() propertyId?: string;
  
  propertyForm!: FormGroup;
  isEditMode = false;
  loading = false;
  uploadedImages: PropertyImage[] = [];
  
  propertyTypes = Object.values(PropertyType);
  propertyStatuses = Object.values(PropertyStatus);
  propertyCategories = Object.values(PropertyCategory);
  
  constructor(
    private fb: FormBuilder,
    private propertyService: PropertyService,
    private uploadService: UploadService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService
  ) {}
  
  ngOnInit(): void {
    this.initializeForm();
    this.checkEditMode();
  }
  
  private initializeForm(): void {
    this.propertyForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(10)]],
      description: ['', [Validators.required, Validators.minLength(50)]],
      price: [null, [Validators.required, Validators.min(1)]],
      currency: ['USD', Validators.required],
      type: ['', Validators.required],
      status: ['', Validators.required],
      category: ['', Validators.required],
      
      // Location
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      
      // Details
      bedrooms: [null, [Validators.required, Validators.min(0)]],
      bathrooms: [null, [Validators.required, Validators.min(0)]],
      area: [null, [Validators.required, Validators.min(1)]],
      areaUnit: ['sqft', Validators.required],
      yearBuilt: [null, [Validators.min(1800), Validators.max(new Date().getFullYear())]],
      
      // Features
      features: this.fb.array([]),
      
      // Media
      virtualTour: ['', Validators.pattern(/^https?:\/\/.+/)],
      
      // Settings
      featured: [false]
    });
  }
  
  private checkEditMode(): void {
    this.propertyId = this.route.snapshot.params['id'];
    if (this.propertyId) {
      this.isEditMode = true;
      this.loadProperty();
    }
  }
  
  private loadProperty(): void {
    if (!this.propertyId) return;
    
    this.loading = true;
    this.propertyService.getProperty(this.propertyId).subscribe({
      next: (property) => {
        this.populateForm(property);
        this.uploadedImages = property.images || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading property:', error);
        this.notificationService.showError('Failed to load property');
        this.loading = false;
      }
    });
  }
  
  private populateForm(property: Property): void {
    this.propertyForm.patchValue({
      title: property.title,
      description: property.description,
      price: property.price,
      currency: property.currency,
      type: property.type,
      status: property.status,
      category: property.category,
      address: property.address,
      city: property.city,
      state: property.state,
      zipCode: property.zipCode,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      area: property.area,
      areaUnit: property.areaUnit,
      yearBuilt: property.yearBuilt,
      virtualTour: property.virtualTour,
      featured: property.featured
    });
  }
  
  onSubmit(): void {
    if (this.propertyForm.invalid) {
      this.markFormGroupTouched();
      return;
    }
    
    this.loading = true;
    const propertyData = this.preparePropertyData();
    
    const operation = this.isEditMode
      ? this.propertyService.updateProperty(this.propertyId!, propertyData)
      : this.propertyService.createProperty(propertyData);
    
    operation.subscribe({
      next: (property) => {
        this.notificationService.showSuccess(
          this.isEditMode ? 'Property updated successfully' : 'Property created successfully'
        );
        this.router.navigate(['/seller/properties']);
      },
      error: (error) => {
        console.error('Error saving property:', error);
        this.notificationService.showError('Failed to save property');
        this.loading = false;
      }
    });
  }
  
  onImageUpload(files: File[]): void {
    if (!files.length) return;
    
    this.uploadService.uploadPropertyImages(files).subscribe({
      next: (images) => {
        this.uploadedImages.push(...images);
        this.notificationService.showSuccess('Images uploaded successfully');
      },
      error: (error) => {
        console.error('Error uploading images:', error);
        this.notificationService.showError('Failed to upload images');
      }
    });
  }
  
  onImageRemove(imageId: string): void {
    this.uploadedImages = this.uploadedImages.filter(img => img.id !== imageId);
  }
  
  private preparePropertyData(): CreatePropertyRequest | UpdatePropertyRequest {
    const formValue = this.propertyForm.value;
    return {
      ...formValue,
      images: this.uploadedImages
    };
  }
  
  private markFormGroupTouched(): void {
    Object.keys(this.propertyForm.controls).forEach(key => {
      const control = this.propertyForm.get(key);
      control?.markAsTouched();
    });
  }
}
```

## 5. Admin Feature Components

### AdminDashboardComponent
```typescript
@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  systemStats = {
    totalUsers: 0,
    totalProperties: 0,
    pendingApprovals: 0,
    activeListings: 0,
    totalRevenue: 0,
    monthlyGrowth: 0
  };
  
  userStats = {
    customers: 0,
    sellers: 0,
    admins: 0,
    pendingSellers: 0
  };
  
  propertyStats = {
    forSale: 0,
    forRent: 0,
    sold: 0,
    rented: 0
  };
  
  recentActivities: AdminActivity[] = [];
  chartData: ChartData[] = [];
  
  constructor(
    private adminService: AdminService,
    private analyticsService: AnalyticsService
  ) {}
  
  ngOnInit(): void {
    this.loadDashboardData();
  }
  
  private loadDashboardData(): void {
    forkJoin({
      systemStats: this.adminService.getSystemStats(),
      userStats: this.adminService.getUserStats(),
      propertyStats: this.adminService.getPropertyStats(),
      activities: this.adminService.getRecentActivities(10),
      chartData: this.analyticsService.getSystemAnalytics(30)
    }).subscribe({
      next: (data) => {
        this.systemStats = data.systemStats;
        this.userStats = data.userStats;
        this.propertyStats = data.propertyStats;
        this.recentActivities = data.activities;
        this.chartData = data.chartData;
      },
      error: (error) => console.error('Error loading dashboard data:', error)
    });
  }
}
```

### ApprovalsComponent
```typescript
@Component({
  selector: 'app-approvals',
  templateUrl: './approvals.component.html',
  styleUrls: ['./approvals.component.scss']
})
export class ApprovalsComponent implements OnInit {
  pendingApprovals: SellerApproval[] = [];
  approvalHistory: SellerApproval[] = [];
  loading = false;
  selectedTab = 'pending';
  
  constructor(
    private adminService: AdminService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {}
  
  ngOnInit(): void {
    this.loadApprovals();
  }
  
  private loadApprovals(): void {
    this.loading = true;
    forkJoin({
      pending: this.adminService.getPendingApprovals(),
      history: this.adminService.getApprovalHistory()
    }).subscribe({
      next: (data) => {
        this.pendingApprovals = data.pending;
        this.approvalHistory = data.history;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading approvals:', error);
        this.loading = false;
      }
    });
  }
  
  onApprove(approval: SellerApproval): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: 'Approve Seller',
        message: `Are you sure you want to approve ${approval.user.firstName} ${approval.user.lastName} as a seller?`,
        confirmText: 'Approve',
        cancelText: 'Cancel'
      }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.adminService.approveSeller(approval.id).subscribe({
          next: () => {
            this.notificationService.showSuccess('Seller approved successfully');
            this.loadApprovals();
          },
          error: (error) => {
            console.error('Error approving seller:', error);
            this.notificationService.showError('Failed to approve seller');
          }
        });
      }
    });
  }
  
  onReject(approval: SellerApproval): void {
    const dialogRef = this.dialog.open(RejectApprovalDialogComponent, {
      data: { approval }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.adminService.rejectSeller(approval.id, result.reason).subscribe({
          next: () => {
            this.notificationService.showSuccess('Seller application rejected');
            this.loadApprovals();
          },
          error: (error) => {
            console.error('Error rejecting seller:', error);
            this.notificationService.showError('Failed to reject seller');
          }
        });
      }
    });
  }
}
```

## 6. Layout Components

### CustomerLayoutComponent
```typescript
@Component({
  selector: 'app-customer-layout',
  templateUrl: './customer-layout.component.html',
  styleUrls: ['./customer-layout.component.scss']
})
export class CustomerLayoutComponent implements OnInit {
  user: User | null = null;
  sidebarOpen = true;
  
  navigationItems = [
    { label: 'Dashboard', route: '/customer/dashboard', icon: 'dashboard' },
    { label: 'Favorites', route: '/customer/favorites', icon: 'favorite' },
    { label: 'Inquiries', route: '/customer/inquiries', icon: 'message' },
    { label: 'Profile', route: '/customer/profile', icon: 'person' }
  ];
  
  constructor(
    private authService: AuthService,
    private store: Store
  ) {}
  
  ngOnInit(): void {
    this.store.select(selectCurrentUser).subscribe(user => {
      this.user = user;
    });
  }
  
  onSidebarToggle(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
  
  onLogout(): void {
    this.authService.logout();
  }
}
```

This component breakdown provides a comprehensive overview of all major components in the real estate application, following the Makaan design system and implementing role-based functionality with proper TypeScript typing and Angular best practices.