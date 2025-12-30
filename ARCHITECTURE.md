# Angular Real Estate Application Architecture

## 1. Project Structure (Production-Ready)

```
src/
├── app/
│   ├── core/                          # Singleton services, guards, interceptors
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   ├── role.guard.ts
│   │   │   └── seller-approval.guard.ts
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts
│   │   │   ├── error.interceptor.ts
│   │   │   └── loading.interceptor.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── storage.service.ts
│   │   │   ├── notification.service.ts
│   │   │   └── theme.service.ts
│   │   └── models/
│   │       ├── user.model.ts
│   │       ├── property.model.ts
│   │       └── api-response.model.ts
│   │
│   ├── shared/                        # Reusable components, pipes, directives
│   │   ├── components/
│   │   │   ├── makaan-header/
│   │   │   ├── makaan-footer/
│   │   │   ├── property-card/
│   │   │   ├── search-filter/
│   │   │   ├── loading-spinner/
│   │   │   └── confirmation-dialog/
│   │   ├── pipes/
│   │   │   ├── currency-format.pipe.ts
│   │   │   ├── property-status.pipe.ts
│   │   │   └── date-ago.pipe.ts
│   │   ├── directives/
│   │   │   ├── lazy-load.directive.ts
│   │   │   └── role-access.directive.ts
│   │   └── utils/
│   │       ├── constants.ts
│   │       ├── validators.ts
│   │       └── helpers.ts
│   │
│   ├── features/                      # Feature modules (lazy-loaded)
│   │   ├── public/
│   │   │   ├── home/
│   │   │   ├── properties/
│   │   │   ├── property-detail/
│   │   │   ├── about/
│   │   │   └── contact/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── customer/
│   │   │   ├── dashboard/
│   │   │   ├── favorites/
│   │   │   ├── inquiries/
│   │   │   └── profile/
│   │   ├── seller/
│   │   │   ├── dashboard/
│   │   │   ├── properties/
│   │   │   ├── analytics/
│   │   │   └── profile/
│   │   └── admin/
│   │       ├── dashboard/
│   │       ├── users/
│   │       ├── properties/
│   │       ├── approvals/
│   │       └── settings/
│   │
│   ├── layout/                        # Layout components
│   │   ├── public-layout/
│   │   ├── auth-layout/
│   │   ├── customer-layout/
│   │   ├── seller-layout/
│   │   └── admin-layout/
│   │
│   └── store/                         # NgRx state management
│       ├── auth/
│       ├── properties/
│       ├── users/
│       └── ui/
│
├── assets/                            # Static assets from Makaan template
│   ├── css/
│   │   ├── makaan-theme.css          # Extracted Makaan styles
│   │   └── custom-overrides.css
│   ├── images/
│   │   ├── makaan/                   # Makaan template images
│   │   └── uploads/                  # User uploaded images
│   ├── fonts/
│   └── icons/
│
├── environments/
│   ├── environment.ts
│   ├── environment.prod.ts
│   └── environment.staging.ts
│
└── styles/                           # Global styles
    ├── _variables.scss               # Makaan color scheme
    ├── _mixins.scss
    ├── _components.scss
    └── styles.scss
```

## 2. Module & Component Breakdown

### Core Module (Singleton)
```typescript
@NgModule({
  providers: [
    AuthService,
    StorageService,
    NotificationService,
    ThemeService,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import only once.');
    }
  }
}
```

### Shared Module (Reusable Components)
```typescript
@NgModule({
  declarations: [
    MakaanHeaderComponent,
    MakaanFooterComponent,
    PropertyCardComponent,
    SearchFilterComponent,
    LoadingSpinnerComponent,
    ConfirmationDialogComponent,
    CurrencyFormatPipe,
    PropertyStatusPipe,
    DateAgoPipe,
    LazyLoadDirective,
    RoleAccessDirective
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  exports: [
    // Export all components, pipes, directives
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ]
})
export class SharedModule {}
```

### Feature Modules (Lazy-Loaded)

#### Public Module
```typescript
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'properties', component: PropertiesComponent },
  { path: 'property/:id', component: PropertyDetailComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent }
];

@NgModule({
  declarations: [
    HomeComponent,
    PropertiesComponent,
    PropertyDetailComponent,
    AboutComponent,
    ContactComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class PublicModule {}
```

#### Customer Module
```typescript
const routes: Routes = [
  {
    path: '',
    component: CustomerLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['customer'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: CustomerDashboardComponent },
      { path: 'favorites', component: FavoritesComponent },
      { path: 'inquiries', component: InquiriesComponent },
      { path: 'profile', component: ProfileComponent }
    ]
  }
];
```

#### Seller Module
```typescript
const routes: Routes = [
  {
    path: '',
    component: SellerLayoutComponent,
    canActivate: [AuthGuard, RoleGuard, SellerApprovalGuard],
    data: { roles: ['seller'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: SellerDashboardComponent },
      { path: 'properties', loadChildren: () => import('./properties/properties.module').then(m => m.PropertiesModule) },
      { path: 'analytics', component: AnalyticsComponent },
      { path: 'profile', component: ProfileComponent }
    ]
  }
];
```

#### Admin Module
```typescript
const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['admin'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'users', component: UsersComponent },
      { path: 'properties', component: PropertiesManagementComponent },
      { path: 'approvals', component: ApprovalsComponent },
      { path: 'settings', component: SettingsComponent }
    ]
  }
];
```

## 3. Data Models

### User Model
```typescript
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  // Seller specific
  companyName?: string;
  licenseNumber?: string;
  approvalStatus?: ApprovalStatus;
  approvedAt?: Date;
  approvedBy?: string;
}

export enum UserRole {
  PUBLIC = 'public',
  CUSTOMER = 'customer',
  SELLER = 'seller',
  ADMIN = 'admin'
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended'
}

export enum ApprovalStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}
```

### Property Model
```typescript
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  type: PropertyType;
  status: PropertyStatus;
  category: PropertyCategory;
  
  // Location
  address: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  
  // Details
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: 'sqft' | 'sqm';
  yearBuilt?: number;
  
  // Media
  images: PropertyImage[];
  virtualTour?: string;
  
  // Seller info
  sellerId: string;
  sellerInfo: {
    name: string;
    phone: string;
    email: string;
    avatar?: string;
  };
  
  // Metadata
  featured: boolean;
  views: number;
  favorites: number;
  createdAt: Date;
  updatedAt: Date;
}

export enum PropertyType {
  APARTMENT = 'apartment',
  VILLA = 'villa',
  HOUSE = 'house',
  OFFICE = 'office',
  BUILDING = 'building',
  TOWNHOUSE = 'townhouse',
  SHOP = 'shop',
  GARAGE = 'garage'
}

export enum PropertyStatus {
  FOR_SALE = 'for_sale',
  FOR_RENT = 'for_rent',
  SOLD = 'sold',
  RENTED = 'rented'
}

export enum PropertyCategory {
  RESIDENTIAL = 'residential',
  COMMERCIAL = 'commercial',
  INDUSTRIAL = 'industrial'
}
```

## 4. State Management (NgRx with Signals)

### Auth State
```typescript
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null
};
```

### Properties State
```typescript
export interface PropertiesState {
  properties: Property[];
  selectedProperty: Property | null;
  filters: PropertyFilters;
  pagination: Pagination;
  loading: boolean;
  error: string | null;
}

export interface PropertyFilters {
  search?: string;
  type?: PropertyType;
  status?: PropertyStatus;
  priceRange?: {
    min: number;
    max: number;
  };
  location?: string;
  bedrooms?: number;
  bathrooms?: number;
}
```

## 5. Services Architecture

### Auth Service
```typescript
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'user_data';
  
  constructor(
    private http: HttpClient,
    private storage: StorageService,
    private router: Router,
    private store: Store
  ) {}
  
  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/login', credentials)
      .pipe(
        tap(response => {
          this.storage.setItem(this.TOKEN_KEY, response.token);
          this.storage.setItem(this.USER_KEY, response.user);
          this.store.dispatch(AuthActions.loginSuccess({ user: response.user, token: response.token }));
        })
      );
  }
  
  logout(): void {
    this.storage.removeItem(this.TOKEN_KEY);
    this.storage.removeItem(this.USER_KEY);
    this.store.dispatch(AuthActions.logout());
    this.router.navigate(['/']);
  }
  
  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }
  
  isSellerApproved(): boolean {
    const user = this.getCurrentUser();
    return user?.role === UserRole.SELLER && user?.approvalStatus === ApprovalStatus.APPROVED;
  }
}
```

### Property Service
```typescript
@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private readonly API_URL = '/api/properties';
  
  constructor(private http: HttpClient) {}
  
  getProperties(filters?: PropertyFilters, pagination?: Pagination): Observable<PropertyResponse> {
    const params = this.buildQueryParams(filters, pagination);
    return this.http.get<PropertyResponse>(this.API_URL, { params });
  }
  
  getProperty(id: string): Observable<Property> {
    return this.http.get<Property>(`${this.API_URL}/${id}`);
  }
  
  createProperty(property: CreatePropertyRequest): Observable<Property> {
    return this.http.post<Property>(this.API_URL, property);
  }
  
  updateProperty(id: string, property: UpdatePropertyRequest): Observable<Property> {
    return this.http.put<Property>(`${this.API_URL}/${id}`, property);
  }
  
  deleteProperty(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
  
  uploadImages(propertyId: string, files: File[]): Observable<PropertyImage[]> {
    const formData = new FormData();
    files.forEach(file => formData.append('images', file));
    return this.http.post<PropertyImage[]>(`${this.API_URL}/${propertyId}/images`, formData);
  }
}
```

## 6. Routing Strategy

### App Routing Module
```typescript
const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/public/public.module').then(m => m.PublicModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'customer',
    loadChildren: () => import('./features/customer/customer.module').then(m => m.CustomerModule),
    canLoad: [AuthGuard]
  },
  {
    path: 'seller',
    loadChildren: () => import('./features/seller/seller.module').then(m => m.SellerModule),
    canLoad: [AuthGuard, SellerApprovalGuard]
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.module').then(m => m.AdminModule),
    canLoad: [AuthGuard, AdminGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
```

## 7. Theme Integration (Makaan Colors)

### SCSS Variables
```scss
// Makaan Theme Colors
:root {
  --makaan-primary: #00B98E;
  --makaan-secondary: #FF6922;
  --makaan-light: #EFFDF5;
  --makaan-dark: #0E2E50;
  --makaan-white: #FFFFFF;
  --makaan-gray-100: #F8F9FA;
  --makaan-gray-200: #E9ECEF;
  --makaan-gray-300: #DEE2E6;
  --makaan-gray-400: #CED4DA;
  --makaan-gray-500: #ADB5BD;
  --makaan-gray-600: #6C757D;
  --makaan-gray-700: #495057;
  --makaan-gray-800: #343A40;
  --makaan-gray-900: #212529;
}

// Angular Material Theme Override
@use '@angular/material' as mat;

$makaan-primary: mat.define-palette(mat.$teal-palette, 500);
$makaan-accent: mat.define-palette(mat.$orange-palette, 500);
$makaan-warn: mat.define-palette(mat.$red-palette);

$makaan-theme: mat.define-light-theme((
  color: (
    primary: $makaan-primary,
    accent: $makaan-accent,
    warn: $makaan-warn,
  )
));

@include mat.all-component-themes($makaan-theme);
```

This architecture provides a solid foundation for a production-ready real estate application that maintains the Makaan design system while implementing modern Angular best practices.