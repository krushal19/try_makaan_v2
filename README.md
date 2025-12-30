# 🏠 Makaan - Real Estate Platform

A comprehensive real estate web application built with Angular and Express.js, featuring role-based authentication and property management.

## 🚀 Features

### 🔐 Authentication System
- **Customer Registration & Login** - Immediate access after registration
- **Seller Registration & Login** - Requires admin approval before access
- **Admin Login** - Static credentials (admin/123) via URL-only access
- **Role-based Routing** - Automatic redirection based on user role
- **Secure Password Management** - Password validation and confirmation

### 👥 User Roles & Panels

#### 🛒 Customer Panel
- Dashboard with property statistics
- Browse and search properties
- Favorite properties management
- Rental agreements tracking
- Profile management
- Property inquiry system

#### 🏢 Seller Panel
- Property management (Add, Edit, Delete)
- Rental agreement creation and management
- Dashboard with seller analytics
- Document management
- Profile and business information
- Property listing management

#### ⚙️ Admin Panel
- User management (Customers & Sellers)
- Seller approval workflow
- Property oversight and management
- System analytics and reporting
- Agreement monitoring
- User role management

### 💰 Currency & Localization
- **Indian Rupee (₹)** standardization throughout the application
- Proper currency formatting and display
- Localized number formatting

### 🎨 UI/UX Features
- **Makaan Theme** consistency across all panels
- Responsive design for all devices
- Modern Bootstrap-based UI
- FontAwesome icons integration
- Smooth animations and transitions

## 🛠️ Technology Stack

### Frontend
- **Angular 17** - Modern web framework
- **TypeScript** - Type-safe development
- **RxJS** - Reactive programming
- **Bootstrap 5** - UI framework
- **SCSS** - Enhanced styling
- **FontAwesome** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT** - Authentication tokens
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger

### Data Storage
- **LocalStorage** - Client-side data persistence
- **Future Firebase Integration** - Scalable cloud database

## 📁 Project Structure

```
real-estate-app/
├── frontend/                 # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin/        # Admin panel module
│   │   │   ├── customer/     # Customer panel module
│   │   │   ├── seller/       # Seller panel module
│   │   │   ├── core/         # Core services & models
│   │   │   ├── shared/       # Shared components
│   │   │   └── features/     # Feature modules
│   │   └── environments/     # Environment configurations
│   └── package.json
├── backend/                  # Express.js API
│   ├── config/              # Configuration files
│   ├── routes/              # API routes
│   ├── middleware/          # Custom middleware
│   ├── services/            # Business logic
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)
- Angular CLI (v17 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-estate-app
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env file with your configurations
   npm start
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   ng serve
   ```

4. **Access the Application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/api/docs

## 🔑 Default Credentials

### Admin Access
- **URL**: http://localhost:4200/admin
- **Username**: admin
- **Password**: 123

### Test Users
You can register new customers and sellers through the registration page.

## 🌐 Available Routes

### Public Routes
- `/` - Home page
- `/auth/login` - User login
- `/auth/register` - User registration
- `/about` - About page
- `/contact` - Contact page

### Customer Routes (Protected)
- `/customer/dashboard` - Customer dashboard
- `/customer/properties` - Property browsing
- `/customer/agreements` - Rental agreements
- `/customer/profile` - Profile management

### Seller Routes (Protected + Approval Required)
- `/seller/dashboard` - Seller dashboard
- `/seller/add-property` - Add new property
- `/seller/manage-properties` - Property management
- `/seller/agreements` - Agreement management
- `/seller/profile` - Profile management

### Admin Routes (URL-only Access)
- `/admin` - Admin login
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - User management
- `/admin/properties` - Property oversight

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:4200
ADMIN_USERNAME=admin
ADMIN_PASSWORD=123
DEFAULT_CURRENCY=INR
CURRENCY_SYMBOL=₹
```

#### Frontend (environment.ts)
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  currency: {
    symbol: '₹',
    code: 'INR'
  }
};
```

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
ng test                    # Unit tests
ng e2e                     # End-to-end tests
ng build --prod           # Production build test
```

### Backend Testing
```bash
cd backend
npm test                   # Run tests
npm run lint              # Code linting
```

## 📦 Deployment

### Frontend Deployment
```bash
cd frontend
ng build --configuration production
# Deploy dist/ folder to your hosting service
```

### Backend Deployment
```bash
cd backend
# Set production environment variables
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation in the `/docs` folder
- Review the API documentation at `/api/docs`

## 🔮 Future Enhancements

- [ ] Firebase integration for real-time data
- [ ] Payment gateway integration
- [ ] Advanced property search filters
- [ ] Property image upload and gallery
- [ ] Email notifications system
- [ ] Mobile app development
- [ ] Property valuation tools
- [ ] Virtual property tours

---

**Built with ❤️ using Angular and Express.js**