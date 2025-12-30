# Real Estate Backend API

A comprehensive Express.js backend for the Real Estate web application with Indian Rupee (₹) currency support, role-based authentication, and LocalStorage simulation.

## 🚀 Features

### Core Functionality
- **Authentication & Authorization**: JWT-based auth with role-based access control
- **User Management**: Customer, Seller, and Admin roles with approval workflow
- **Property Management**: CRUD operations with advanced filtering and search
- **Rent Agreements**: Complete rental agreement lifecycle management
- **Feedback System**: Customer reviews and seller responses
- **Admin Panel**: Comprehensive admin dashboard with statistics

### Currency Support
- **Indian Rupee (₹) Only**: All monetary values in INR
- **Formatted Responses**: Automatic currency formatting in API responses
- **Validation**: Price range validation for Indian real estate market

### Security Features
- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Customer, Seller, Admin permissions
- **Rate Limiting**: API rate limiting to prevent abuse
- **Input Validation**: Comprehensive request validation using Joi
- **CORS Protection**: Configurable CORS for frontend integration

## 📁 Project Structure

```
backend/
├── config/
│   └── config.js              # Environment configuration
├── controllers/               # Route controllers (future expansion)
├── data/                     # JSON data files (LocalStorage simulation)
├── middleware/
│   ├── auth.js               # Authentication middleware
│   ├── validation.js         # Request validation schemas
│   ├── errorHandler.js       # Global error handling
│   └── notFound.js           # 404 handler
├── routes/
│   ├── auth.js               # Authentication routes
│   ├── users.js              # User management routes
│   ├── properties.js         # Property CRUD routes
│   ├── agreements.js         # Rent agreement routes
│   ├── feedback.js           # Feedback system routes
│   └── admin.js              # Admin panel routes
├── services/
│   ├── storageService.js     # LocalStorage simulation service
│   └── authService.js        # Authentication business logic
├── uploads/                  # File upload directory
├── app.js                    # Express app configuration
├── server.js                 # Server startup
├── package.json              # Dependencies and scripts
└── .env                      # Environment variables
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16.0.0 or higher)
- npm (v8.0.0 or higher)

### Installation Steps

1. **Navigate to backend directory**:
   ```bash
   cd real-estate-app/backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Configuration**:
   The `.env` file is already configured with default values. Modify as needed:
   ```env
   PORT=3000
   NODE_ENV=development
   JWT_SECRET=makaan_real_estate_jwt_secret_key_2024_secure_random_string
   JWT_EXPIRES_IN=24h
   FRONTEND_URL=http://localhost:4200
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=123
   DEFAULT_CURRENCY=INR
   CURRENCY_SYMBOL=₹
   ```

4. **Start the server**:
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Verify installation**:
   - Health check: `GET http://localhost:3000/health`
   - API docs: `GET http://localhost:3000/api/docs`

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "role": "customer"
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Admin Login
```http
POST /auth/admin/login
Content-Type: application/json

{
  "username": "admin",
  "password": "123"
}
```

### Property Endpoints

#### Get All Properties
```http
GET /properties?page=1&limit=12&city=Mumbai&minPrice=1000000&maxPrice=5000000
```

#### Create Property (Seller Only)
```http
POST /properties
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Luxury 3BHK Apartment",
  "description": "Beautiful apartment with sea view",
  "price": 35000000,
  "type": "apartment",
  "category": "residential",
  "address": "Carter Road, Bandra West",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400050",
  "area": "Bandra West",
  "bedrooms": 3,
  "bathrooms": 3,
  "areaSize": 1450,
  "areaUnit": "sqft"
}
```

### Agreement Endpoints

#### Create Rent Agreement (Customer Only)
```http
POST /agreements
Authorization: Bearer <token>
Content-Type: application/json

{
  "propertyId": "property_id_here",
  "sellerId": "seller_id_here",
  "startDate": "2024-01-01",
  "endDate": "2024-12-31",
  "monthlyRent": 85000,
  "securityDeposit": 170000
}
```

### Feedback Endpoints

#### Submit Feedback (Customer Only)
```http
POST /feedback
Authorization: Bearer <token>
Content-Type: application/json

{
  "propertyId": "property_id_here",
  "sellerId": "seller_id_here",
  "rating": 5,
  "title": "Excellent Property",
  "comment": "Great location and well-maintained property."
}
```

### Admin Endpoints

#### Get Dashboard Statistics
```http
GET /admin/dashboard
Authorization: Bearer <admin_token>
```

#### Approve Seller
```http
PUT /admin/sellers/{sellerId}/approve
Authorization: Bearer <admin_token>
```

## 🔐 Authentication & Authorization

### User Roles
1. **Customer**: Can browse properties, create agreements, submit feedback
2. **Seller**: Can manage properties (after admin approval), view agreements
3. **Admin**: Full access to all resources and user management

### JWT Token Structure
```json
{
  "userId": "user_id",
  "email": "user@example.com",
  "role": "customer|seller|admin",
  "approvalStatus": "approved|pending|rejected"
}
```

### Protected Routes
- All routes under `/api/properties` (POST, PUT, DELETE) require authentication
- Seller routes require `requireSellerApproval` middleware
- Admin routes require `requireAdmin` middleware

## 💾 Data Storage

### LocalStorage Simulation
The backend uses a file-based storage system that simulates LocalStorage:

- **Data Files**: Stored in `/data/` directory as JSON files
- **Collections**: `users.json`, `properties.json`, `agreements.json`, `feedback.json`
- **Auto-initialization**: Files created automatically on first run
- **Backup Support**: Built-in backup functionality

### Data Models

#### User Model
```json
{
  "id": "unique_id",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "hashed_password",
  "phone": "9876543210",
  "role": "customer|seller|admin",
  "status": "active|inactive",
  "approvalStatus": "approved|pending|rejected",
  "currency": "INR",
  "currencySymbol": "₹",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Property Model
```json
{
  "id": "unique_id",
  "title": "Property Title",
  "description": "Property description",
  "price": 35000000,
  "currency": "INR",
  "sellerId": "seller_id",
  "type": "apartment|villa|house|office|building|land",
  "category": "residential|commercial",
  "status": "for_sale|for_rent|sold|rented",
  "address": "Full address",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400050",
  "area": "Bandra West",
  "bedrooms": 3,
  "bathrooms": 3,
  "areaSize": 1450,
  "areaUnit": "sqft",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)
- `JWT_SECRET`: JWT signing secret
- `JWT_EXPIRES_IN`: Token expiration time
- `FRONTEND_URL`: Frontend URL for CORS
- `ADMIN_USERNAME`: Static admin username
- `ADMIN_PASSWORD`: Static admin password

### Rate Limiting
- **Window**: 15 minutes
- **Max Requests**: 100 per window
- **Applies to**: All `/api/*` routes

## 🧪 Testing

### Manual Testing
1. **Health Check**: `GET /health`
2. **API Documentation**: `GET /api/docs`
3. **User Registration**: `POST /api/auth/register`
4. **User Login**: `POST /api/auth/login`
5. **Admin Login**: `POST /api/auth/admin/login`

### Test Data
The system starts with empty data files. Create test data through the API endpoints or manually add to JSON files in `/data/` directory.

## 🚀 Deployment

### Production Setup
1. **Environment**: Set `NODE_ENV=production`
2. **Security**: Update JWT secret and admin credentials
3. **CORS**: Configure `FRONTEND_URL` for production domain
4. **Process Manager**: Use PM2 or similar for process management
5. **Reverse Proxy**: Configure Nginx or Apache for production

### Docker Support (Future)
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔄 Migration to Firebase

The backend is designed for easy migration to Firebase Firestore:

1. **Replace StorageService**: Swap file-based storage with Firestore SDK
2. **Update Configuration**: Add Firebase credentials to environment
3. **Maintain API Contracts**: No changes needed to route handlers
4. **Data Migration**: Use provided backup functionality to export data

### Migration Steps
```javascript
// Example migration service
class FirebaseMigrationService {
  async migrateFromLocalStorage() {
    const backup = await storageService.backup();
    // Import backup data to Firestore
  }
}
```

## 📊 Monitoring & Logging

### Logging
- **Development**: Detailed console logs with Morgan
- **Production**: Structured logging (ready for external services)
- **Error Tracking**: Comprehensive error handling and logging

### Health Monitoring
- **Health Endpoint**: `/health` for uptime monitoring
- **API Status**: Real-time API status in health response
- **Performance**: Request timing and response monitoring

## 🤝 Contributing

### Code Style
- **ESLint**: Configured for consistent code style
- **Prettier**: Code formatting
- **Naming**: Descriptive variable and function names
- **Comments**: Comprehensive inline documentation

### Development Workflow
1. Create feature branch
2. Implement changes with tests
3. Update documentation
4. Submit pull request

## 📄 License

This project is part of the Real Estate Application suite. See main project LICENSE for details.

## 🆘 Support

### Common Issues
1. **Port Already in Use**: Change PORT in `.env` file
2. **CORS Errors**: Update FRONTEND_URL in configuration
3. **Authentication Failures**: Verify JWT_SECRET configuration
4. **File Permissions**: Ensure write access to `/data/` directory

### Contact
For technical support or questions, refer to the main project documentation or create an issue in the project repository.

---

**Note**: This backend is designed to work seamlessly with the Angular frontend. Ensure both applications are running for full functionality.