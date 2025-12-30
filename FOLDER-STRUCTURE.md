# Production-Ready Folder Structure

## Complete Angular Project Structure

```
real-estate-app/
├── .angular/                          # Angular CLI cache
├── .vscode/                           # VS Code settings
│   ├── extensions.json
│   ├── launch.json
│   ├── settings.json
│   └── tasks.json
├── dist/                              # Build output
├── node_modules/                      # Dependencies
├── src/
│   ├── app/
│   │   ├── core/                      # Singleton services (imported once)
│   │   │   ├── guards/
│   │   │   │   ├── auth.guard.ts
│   │   │   │   ├── role.guard.ts
│   │   │   │   ├── seller-approval.guard.ts
│   │   │   │   └── index.ts
│   │   │   ├── interceptors/
│   │   │   │   ├── auth.interceptor.ts
│   │   │   │   ├── error.interceptor.ts
│   │   │   │   ├── loading.interceptor.ts
│   │   │   │   └── index.ts
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── storage.service.ts
│   │   │   │   ├── notification.service.ts
│   │   │   │   ├── theme.service.ts
│   │   │   │   ├── property.service.ts
│   │   │   │   ├── user.service.ts
│   │   │   │   ├── upload.service.ts
│   │   │   │   └── index.ts
│   │   │   ├── models/
│   │   │   │   ├── user.model.ts
│   │   │   │   ├── property.model.ts
│   │   │   │   ├── api-response.model.ts
│   │   │   │   ├── auth.model.ts
│   │   │   │   └── index.ts
│   │   │   ├── enums/
│   │   │   │   ├── user-role.enum.ts
│   │   │   │   ├── property-type.enum.ts
│   │   │   │   ├── property-status.enum.ts
│   │   │   │   └── index.ts
│   │   │   ├── constants/
│   │   │   │   ├── api.constants.ts
│   │   │   │   ├── app.constants.ts
│   │   │   │   ├── storage.constants.ts
│   │   │   │   └── index.ts
│   │   │   └── core.module.ts
│   │   │
│   │   ├── shared/                    # Reusable components, pipes, directives
│   │   │   ├── components/
│   │   │   │   ├── makaan-header/
│   │   │   │   │   ├── makaan-header.component.ts
│   │   │   │   │   ├── makaan-header.component.html
│   │   │   │   │   ├── makaan-header.component.scss
│   │   │   │   │   └── makaan-header.component.spec.ts
│   │   │   │   ├── makaan-footer/
│   │   │   │   │   ├── makaan-footer.component.ts
│   │   │   │   │   ├── makaan-footer.component.html
│   │   │   │   │   ├── makaan-footer.component.scss
│   │   │   │   │   └── makaan-footer.component.spec.ts
│   │   │   │   ├── property-card/
│   │   │   │   │   ├── property-card.component.ts
│   │   │   │   │   ├── property-card.component.html
│   │   │   │   │   ├── property-card.component.scss
│   │   │   │   │   └── property-card.component.spec.ts
│   │   │   │   ├── search-filter/
│   │   │   │   │   ├── search-filter.component.ts
│   │   │   │   │   ├── search-filter.component.html
│   │   │   │   │   ├── search-filter.component.scss
│   │   │   │   │   └── search-filter.component.spec.ts
│   │   │   │   ├── loading-spinner/
│   │   │   │   │   ├── loading-spinner.component.ts
│   │   │   │   │   ├── loading-spinner.component.html
│   │   │   │   │   ├── loading-spinner.component.scss
│   │   │   │   │   └── loading-spinner.component.spec.ts
│   │   │   │   ├── confirmation-dialog/
│   │   │   │   │   ├── confirmation-dialog.component.ts
│   │   │   │   │   ├── confirmation-dialog.component.html
│   │   │   │   │   ├── confirmation-dialog.component.scss
│   │   │   │   │   └── confirmation-dialog.component.spec.ts
│   │   │   │   ├── breadcrumb/
│   │   │   │   ├── pagination/
│   │   │   │   ├── image-gallery/
│   │   │   │   ├── rating-stars/
│   │   │   │   └── index.ts
│   │   │   ├── pipes/
│   │   │   │   ├── currency-format.pipe.ts
│   │   │   │   ├── property-status.pipe.ts
│   │   │   │   ├── date-ago.pipe.ts
│   │   │   │   ├── truncate.pipe.ts
│   │   │   │   ├── safe-html.pipe.ts
│   │   │   │   └── index.ts
│   │   │   ├── directives/
│   │   │   │   ├── lazy-load.directive.ts
│   │   │   │   ├── role-access.directive.ts
│   │   │   │   ├── click-outside.directive.ts
│   │   │   │   ├── auto-focus.directive.ts
│   │   │   │   └── index.ts
│   │   │   ├── validators/
│   │   │   │   ├── custom-validators.ts
│   │   │   │   ├── async-validators.ts
│   │   │   │   └── index.ts
│   │   │   ├── utils/
│   │   │   │   ├── helpers.ts
│   │   │   │   ├── formatters.ts
│   │   │   │   ├── validators.ts
│   │   │   │   └── index.ts
│   │   │   └── shared.module.ts
│   │   │
│   │   ├── features/                  # Feature modules (lazy-loaded)
│   │   │   ├── public/
│   │   │   │   ├── home/
│   │   │   │   │   ├── components/
│   │   │   │   │   │   ├── hero-section/
│   │   │   │   │   │   ├── property-types/
│   │   │   │   │   │   ├── featured-properties/
│   │   │   │   │   │   ├── testimonials/
│   │   │   │   │   │   └── call-to-action/
│   │   │   │   │   ├── home.component.ts
│   │   │   │   │   ├── home.component.html
│   │   │   │   │   ├── home.component.scss
│   │   │   │   │   └── home.component.spec.ts
│   │   │   │   ├── properties/
│   │   │   │   │   ├── components/
│   │   │   │   │   │   ├── property-list/
│   │   │   │   │   │   ├── property-filters/
│   │   │   │   │   │   └── property-sort/
│   │   │   │   │   ├── properties.component.ts
│   │   │   │   │   ├── properties.component.html
│   │   │   │   │   ├── properties.component.scss
│   │   │   │   │   └── properties.component.spec.ts
│   │   │   │   ├── property-detail/
│   │   │   │   │   ├── components/
│   │   │   │   │   │   ├── property-gallery/
│   │   │   │   │   │   ├── property-info/
│   │   │   │   │   │   ├── contact-form/
│   │   │   │   │   │   └── similar-properties/
│   │   │   │   │   ├── property-detail.component.ts
│   │   │   │   │   ├── property-detail.component.html
│   │   │   │   │   ├── property-detail.component.scss
│   │   │   │   │   └── property-detail.component.spec.ts
│   │   │   │   ├── about/
│   │   │   │   │   ├── about.component.ts
│   │   │   │   │   ├── about.component.html
│   │   │   │   │   ├── about.component.scss
│   │   │   │   │   └── about.component.spec.ts
│   │   │   │   ├── contact/
│   │   │   │   │   ├── contact.component.ts
│   │   │   │   │   ├── contact.component.html
│   │   │   │   │   ├── contact.component.scss
│   │   │   │   │   └── contact.component.spec.ts
│   │   │   │   ├── public-routing.module.ts
│   │   │   │   └── public.module.ts
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   │   ├── login.component.ts
│   │   │   │   │   ├── login.component.html
│   │   │   │   │   ├── login.component.scss
│   │   │   │   │   └── login.component.spec.ts
│   │   │   │   ├── register/
│   │   │   │   │   ├── components/
│   │   │   │   │   │   ├── customer-register/
│   │   │   │   │   │   └── seller-register/
│   │   │   │   │   ├── register.component.ts
│   │   │   │   │   ├── register.component.html
│   │   │   │   │   ├── register.component.scss
│   │   │   │   │   └── register.component.spec.ts
│   │   │   │   ├── forgot-password/
│   │   │   │   │   ├── forgot-password.component.ts
│   │   │   │   │   ├── forgot-password.component.html
│   │   │   │   │   ├── forgot-password.component.scss
│   │   │   │   │   └── forgot-password.component.spec.ts
│   │   │   │   ├── auth-routing.module.ts
│   │   │   │   └── auth.module.ts
│   │   │   │
│   │   │   ├── customer/
│   │   │   │   ├── dashboard/
│   │   │   │   │   ├── components/
│   │   │   │   │   │   ├── stats-cards/
│   │   │   │   │   │   ├── recent-activities/
│   │   │   │   │   │   └── quick-actions/
│   │   │   │   │   ├── customer-dashboard.component.ts
│   │   │   │   │   ├── customer-dashboard.component.html
│   │   │   │   │   ├── customer-dashboard.component.scss
│   │   │   │   │   └── customer-dashboard.component.spec.ts
│   │   │   │   ├── favorites/
│   │   │   │   │   ├── favorites.component.ts
│   │   │   │   │   ├── favorites.component.html
│   │   │   │   │   ├── favorites.component.scss
│   │   │   │   │   └── favorites.component.spec.ts
│   │   │   │   ├── inquiries/
│   │   │   │   │   ├── inquiries.component.ts
│   │   │   │   │   ├── inquiries.component.html
│   │   │   │   │   ├── inquiries.component.scss
│   │   │   │   │   └── inquiries.component.spec.ts
│   │   │   │   ├── profile/
│   │   │   │   │   ├── profile.component.ts
│   │   │   │   │   ├── profile.component.html
│   │   │   │   │   ├── profile.component.scss
│   │   │   │   │   └── profile.component.spec.ts
│   │   │   │   ├── customer-routing.module.ts
│   │   │   │   └── customer.module.ts
│   │   │   │
│   │   │   ├── seller/
│   │   │   │   ├── dashboard/
│   │   │   │   │   ├── components/
│   │   │   │   │   │   ├── property-stats/
│   │   │   │   │   │   ├── recent-inquiries/
│   │   │   │   │   │   └── performance-chart/
│   │   │   │   │   ├── seller-dashboard.component.ts
│   │   │   │   │   ├── seller-dashboard.component.html
│   │   │   │   │   ├── seller-dashboard.component.scss
│   │   │   │   │   └── seller-dashboard.component.spec.ts
│   │   │   │   ├── properties/
│   │   │   │   │   ├── property-list/
│   │   │   │   │   │   ├── property-list.component.ts
│   │   │   │   │   │   ├── property-list.component.html
│   │   │   │   │   │   ├── property-list.component.scss
│   │   │   │   │   │   └── property-list.component.spec.ts
│   │   │   │   │   ├── property-form/
│   │   │   │   │   │   ├── components/
│   │   │   │   │   │   │   ├── basic-info/
│   │   │   │   │   │   │   ├── location-info/
│   │   │   │   │   │   │   ├── property-details/
│   │   │   │   │   │   │   └── image-upload/
│   │   │   │   │   │   ├── property-form.component.ts
│   │   │   │   │   │   ├── property-form.component.html
│   │   │   │   │   │   ├── property-form.component.scss
│   │   │   │   │   │   └── property-form.component.spec.ts
│   │   │   │   │   ├── properties-routing.module.ts
│   │   │   │   │   └── properties.module.ts
│   │   │   │   ├── analytics/
│   │   │   │   │   ├── components/
│   │   │   │   │   │   ├── views-chart/
│   │   │   │   │   │   ├── inquiries-chart/
│   │   │   │   │   │   └── performance-metrics/
│   │   │   │   │   ├── analytics.component.ts
│   │   │   │   │   ├── analytics.component.html
│   │   │   │   │   ├── analytics.component.scss
│   │   │   │   │   └── analytics.component.spec.ts
│   │   │   │   ├── profile/
│   │   │   │   │   ├── profile.component.ts
│   │   │   │   │   ├── profile.component.html
│   │   │   │   │   ├── profile.component.scss
│   │   │   │   │   └── profile.component.spec.ts
│   │   │   │   ├── seller-routing.module.ts
│   │   │   │   └── seller.module.ts
│   │   │   │
│   │   │   └── admin/
│   │   │       ├── dashboard/
│   │   │       │   ├── components/
│   │   │       │   │   ├── system-stats/
│   │   │       │   │   ├── user-stats/
│   │   │       │   │   ├── property-stats/
│   │   │       │   │   └── recent-activities/
│   │   │       │   ├── admin-dashboard.component.ts
│   │   │       │   ├── admin-dashboard.component.html
│   │   │       │   ├── admin-dashboard.component.scss
│   │   │       │   └── admin-dashboard.component.spec.ts
│   │   │       ├── users/
│   │   │       │   ├── components/
│   │   │       │   │   ├── user-list/
│   │   │       │   │   ├── user-detail/
│   │   │       │   │   └── user-actions/
│   │   │       │   ├── users.component.ts
│   │   │       │   ├── users.component.html
│   │   │       │   ├── users.component.scss
│   │   │       │   └── users.component.spec.ts
│   │   │       ├── properties/
│   │   │       │   ├── components/
│   │   │       │   │   ├── property-management/
│   │   │       │   │   ├── property-moderation/
│   │   │       │   │   └── property-reports/
│   │   │       │   ├── properties-management.component.ts
│   │   │       │   ├── properties-management.component.html
│   │   │       │   ├── properties-management.component.scss
│   │   │       │   └── properties-management.component.spec.ts
│   │   │       ├── approvals/
│   │   │       │   ├── components/
│   │   │       │   │   ├── pending-approvals/
│   │   │       │   │   ├── approval-history/
│   │   │       │   │   └── approval-actions/
│   │   │       │   ├── approvals.component.ts
│   │   │       │   ├── approvals.component.html
│   │   │       │   ├── approvals.component.scss
│   │   │       │   └── approvals.component.spec.ts
│   │   │       ├── settings/
│   │   │       │   ├── settings.component.ts
│   │   │       │   ├── settings.component.html
│   │   │       │   ├── settings.component.scss
│   │   │       │   └── settings.component.spec.ts
│   │   │       ├── admin-routing.module.ts
│   │   │       └── admin.module.ts
│   │   │
│   │   ├── layout/                    # Layout components
│   │   │   ├── public-layout/
│   │   │   │   ├── public-layout.component.ts
│   │   │   │   ├── public-layout.component.html
│   │   │   │   ├── public-layout.component.scss
│   │   │   │   └── public-layout.component.spec.ts
│   │   │   ├── auth-layout/
│   │   │   │   ├── auth-layout.component.ts
│   │   │   │   ├── auth-layout.component.html
│   │   │   │   ├── auth-layout.component.scss
│   │   │   │   └── auth-layout.component.spec.ts
│   │   │   ├── customer-layout/
│   │   │   │   ├── components/
│   │   │   │   │   ├── customer-sidebar/
│   │   │   │   │   ├── customer-header/
│   │   │   │   │   └── customer-breadcrumb/
│   │   │   │   ├── customer-layout.component.ts
│   │   │   │   ├── customer-layout.component.html
│   │   │   │   ├── customer-layout.component.scss
│   │   │   │   └── customer-layout.component.spec.ts
│   │   │   ├── seller-layout/
│   │   │   │   ├── components/
│   │   │   │   │   ├── seller-sidebar/
│   │   │   │   │   ├── seller-header/
│   │   │   │   │   └── seller-breadcrumb/
│   │   │   │   ├── seller-layout.component.ts
│   │   │   │   ├── seller-layout.component.html
│   │   │   │   ├── seller-layout.component.scss
│   │   │   │   └── seller-layout.component.spec.ts
│   │   │   ├── admin-layout/
│   │   │   │   ├── components/
│   │   │   │   │   ├── admin-sidebar/
│   │   │   │   │   ├── admin-header/
│   │   │   │   │   └── admin-breadcrumb/
│   │   │   │   ├── admin-layout.component.ts
│   │   │   │   ├── admin-layout.component.html
│   │   │   │   ├── admin-layout.component.scss
│   │   │   │   └── admin-layout.component.spec.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── store/                     # NgRx state management
│   │   │   ├── auth/
│   │   │   │   ├── auth.actions.ts
│   │   │   │   ├── auth.effects.ts
│   │   │   │   ├── auth.reducer.ts
│   │   │   │   ├── auth.selectors.ts
│   │   │   │   ├── auth.state.ts
│   │   │   │   └── index.ts
│   │   │   ├── properties/
│   │   │   │   ├── properties.actions.ts
│   │   │   │   ├── properties.effects.ts
│   │   │   │   ├── properties.reducer.ts
│   │   │   │   ├── properties.selectors.ts
│   │   │   │   ├── properties.state.ts
│   │   │   │   └── index.ts
│   │   │   ├── users/
│   │   │   │   ├── users.actions.ts
│   │   │   │   ├── users.effects.ts
│   │   │   │   ├── users.reducer.ts
│   │   │   │   ├── users.selectors.ts
│   │   │   │   ├── users.state.ts
│   │   │   │   └── index.ts
│   │   │   ├── ui/
│   │   │   │   ├── ui.actions.ts
│   │   │   │   ├── ui.effects.ts
│   │   │   │   ├── ui.reducer.ts
│   │   │   │   ├── ui.selectors.ts
│   │   │   │   ├── ui.state.ts
│   │   │   │   └── index.ts
│   │   │   ├── app.state.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.component.spec.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   │
│   ├── assets/                        # Static assets
│   │   ├── css/
│   │   │   ├── makaan-theme.css       # Extracted Makaan styles
│   │   │   ├── bootstrap.min.css      # Bootstrap framework
│   │   │   └── custom-overrides.css   # Custom style overrides
│   │   ├── images/
│   │   │   ├── makaan/                # Makaan template images
│   │   │   │   ├── carousel-1.jpg
│   │   │   │   ├── carousel-2.jpg
│   │   │   │   ├── about.jpg
│   │   │   │   ├── call-to-action.jpg
│   │   │   │   ├── header.jpg
│   │   │   │   ├── property-1.jpg
│   │   │   │   ├── property-2.jpg
│   │   │   │   ├── property-3.jpg
│   │   │   │   ├── property-4.jpg
│   │   │   │   ├── property-5.jpg
│   │   │   │   ├── property-6.jpg
│   │   │   │   ├── team-1.jpg
│   │   │   │   ├── team-2.jpg
│   │   │   │   ├── team-3.jpg
│   │   │   │   ├── team-4.jpg
│   │   │   │   ├── testimonial-1.jpg
│   │   │   │   ├── testimonial-2.jpg
│   │   │   │   ├── testimonial-3.jpg
│   │   │   │   └── testimonial-4.jpg
│   │   │   ├── icons/
│   │   │   │   ├── icon-apartment.png
│   │   │   │   ├── icon-building.png
│   │   │   │   ├── icon-condominium.png
│   │   │   │   ├── icon-deal.png
│   │   │   │   ├── icon-house.png
│   │   │   │   ├── icon-housing.png
│   │   │   │   ├── icon-luxury.png
│   │   │   │   ├── icon-neighborhood.png
│   │   │   │   ├── icon-search.png
│   │   │   │   └── icon-villa.png
│   │   │   ├── uploads/               # User uploaded images
│   │   │   │   ├── properties/
│   │   │   │   ├── avatars/
│   │   │   │   └── documents/
│   │   │   ├── placeholders/          # Placeholder images
│   │   │   └── logos/                 # Brand logos
│   │   ├── fonts/
│   │   │   ├── heebo/
│   │   │   └── inter/
│   │   ├── data/                      # Mock data for development
│   │   │   ├── properties.json
│   │   │   ├── users.json
│   │   │   └── testimonials.json
│   │   └── i18n/                      # Internationalization
│   │       ├── en.json
│   │       ├── es.json
│   │       └── fr.json
│   │
│   ├── environments/
│   │   ├── environment.ts
│   │   ├── environment.prod.ts
│   │   ├── environment.staging.ts
│   │   └── environment.development.ts
│   │
│   ├── styles/                        # Global styles
│   │   ├── _variables.scss            # SCSS variables (Makaan colors)
│   │   ├── _mixins.scss               # SCSS mixins
│   │   ├── _components.scss           # Component-specific styles
│   │   ├── _utilities.scss            # Utility classes
│   │   ├── _responsive.scss           # Responsive breakpoints
│   │   └── styles.scss                # Main stylesheet
│   │
│   ├── favicon.ico
│   ├── index.html
│   └── main.ts
│
├── .editorconfig                      # Editor configuration
├── .gitignore                         # Git ignore rules
├── .prettierrc                        # Prettier configuration
├── angular.json                       # Angular CLI configuration
├── karma.conf.js                      # Karma test configuration
├── package.json                       # NPM dependencies
├── package-lock.json                  # NPM lock file
├── README.md                          # Project documentation
├── tsconfig.json                      # TypeScript configuration
├── tsconfig.app.json                  # App TypeScript configuration
├── tsconfig.spec.json                 # Test TypeScript configuration
└── eslint.config.js                   # ESLint configuration
```

## Key Folder Structure Principles

### 1. **Core Module** (Singleton Services)
- Contains services that should be instantiated only once
- Guards, interceptors, and global services
- Imported only in AppModule

### 2. **Shared Module** (Reusable Components)
- Components, pipes, and directives used across features
- Can be imported by any feature module
- No business logic, only presentation components

### 3. **Feature Modules** (Lazy-Loaded)
- Each feature is a separate module
- Lazy-loaded for better performance
- Contains feature-specific components and services

### 4. **Layout Components**
- Different layouts for different user roles
- Consistent navigation and structure
- Role-based UI elements

### 5. **Store Structure** (NgRx)
- Organized by feature domains
- Each feature has its own state slice
- Actions, effects, reducers, and selectors per feature

### 6. **Assets Organization**
- Makaan template assets preserved
- Organized by type (images, fonts, icons)
- Separate folders for user uploads

### 7. **Styles Architecture**
- SCSS with variables matching Makaan theme
- Modular stylesheets
- Component-specific styles co-located

This structure ensures:
- **Scalability**: Easy to add new features
- **Maintainability**: Clear separation of concerns
- **Performance**: Lazy-loaded modules
- **Consistency**: Shared components and styles
- **Type Safety**: Strong TypeScript typing throughout