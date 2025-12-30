export interface Property {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  
  // Pricing (Indian Rupee)
  price: number;
  currency: 'INR';
  priceType: 'total' | 'per_sqft';
  rentAmount?: number;
  securityDeposit?: number;
  maintenanceCharges?: number;
  
  // Property Details
  type: 'apartment' | 'villa' | 'house' | 'office' | 'building' | 'plot' | 'shop';
  status: 'for_sale' | 'for_rent' | 'sold' | 'rented' | 'draft' | 'inactive';
  category: 'residential' | 'commercial' | 'industrial';
  
  // Location
  address: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  
  // Specifications
  bedrooms?: number;
  bathrooms?: number;
  propertyArea: number;
  areaUnit: 'sqft' | 'sqm' | 'acres';
  furnishingStatus: 'furnished' | 'semi_furnished' | 'unfurnished';
  facing?: 'north' | 'south' | 'east' | 'west' | 'north_east' | 'north_west' | 'south_east' | 'south_west';
  floorNumber?: number;
  totalFloors?: number;
  ageOfProperty?: number;
  
  // Features & Amenities
  features: string[];
  amenities: string[];
  
  // Media
  images: PropertyImage[];
  videos?: PropertyVideo[];
  virtualTour?: string;
  
  // Documents
  documents: PropertyDocument[];
  
  // SEO & Marketing
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  
  // Analytics
  views: number;
  inquiries: number;
  favorites: number;
  
  // Verification
  isVerified: boolean;
  verificationDate?: Date;
  verifiedBy?: string;
}

export interface PropertyImage {
  id: string;
  url: string;
  caption?: string;
  isPrimary: boolean;
  order: number;
}

export interface PropertyVideo {
  id: string;
  url: string;
  thumbnail: string;
  title?: string;
  duration?: number;
}

export interface PropertyDocument {
  id: string;
  name: string;
  type: 'ownership' | 'approval' | 'tax' | 'noc' | 'survey' | 'other';
  url: string;
  uploadedAt: Date;
  isVerified: boolean;
}

export interface PropertyFilters {
  search?: string;
  type?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  city?: string;
  bedrooms?: number;
  bathrooms?: number;
  furnishingStatus?: string;
  sortBy?: 'price' | 'date' | 'area' | 'views';
  sortOrder?: 'asc' | 'desc';
}