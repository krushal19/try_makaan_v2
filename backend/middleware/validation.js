const Joi = require('joi');

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { 
      abortEarly: false,
      stripUnknown: true 
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message,
        value: detail.context?.value
      }));

      return res.status(400).json({
        error: 'Validation failed',
        message: 'Please check the provided data',
        details: errors
      });
    }

    next();
  };
};

// User registration validation
const registerSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required()
    .messages({
      'string.min': 'First name must be at least 2 characters long',
      'string.max': 'First name cannot exceed 50 characters',
      'any.required': 'First name is required'
    }),
  
  lastName: Joi.string().min(2).max(50).required()
    .messages({
      'string.min': 'Last name must be at least 2 characters long',
      'string.max': 'Last name cannot exceed 50 characters',
      'any.required': 'Last name is required'
    }),
  
  email: Joi.string().email().required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  
  password: Joi.string().min(6).max(100).required()
    .messages({
      'string.min': 'Password must be at least 6 characters long',
      'string.max': 'Password cannot exceed 100 characters',
      'any.required': 'Password is required'
    }),
  
  phone: Joi.string().pattern(/^[0-9]{10}$/).required()
    .messages({
      'string.pattern.base': 'Phone number must be exactly 10 digits',
      'any.required': 'Phone number is required'
    }),
  
  role: Joi.string().valid('customer', 'seller').required()
    .messages({
      'any.only': 'Role must be either customer or seller',
      'any.required': 'Role is required'
    }),
  
  dateOfBirth: Joi.date().optional(),
  address: Joi.string().max(200).optional(),
  city: Joi.string().max(50).optional(),
  state: Joi.string().max(50).optional(),
  pincode: Joi.string().pattern(/^[0-9]{6}$/).optional()
    .messages({
      'string.pattern.base': 'Pincode must be exactly 6 digits'
    }),
  occupation: Joi.string().max(100).optional(),
  company: Joi.string().max(100).optional()
});

// User login validation
const loginSchema = Joi.object({
  email: Joi.string().email().required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  
  password: Joi.string().required()
    .messages({
      'any.required': 'Password is required'
    })
});

// Property validation
const propertySchema = Joi.object({
  title: Joi.string().min(5).max(200).required()
    .messages({
      'string.min': 'Property title must be at least 5 characters long',
      'string.max': 'Property title cannot exceed 200 characters',
      'any.required': 'Property title is required'
    }),
  
  description: Joi.string().min(10).max(1000).required()
    .messages({
      'string.min': 'Description must be at least 10 characters long',
      'string.max': 'Description cannot exceed 1000 characters',
      'any.required': 'Property description is required'
    }),
  
  price: Joi.number().min(100000).max(1000000000).required()
    .messages({
      'number.min': 'Property price must be at least ₹1,00,000',
      'number.max': 'Property price cannot exceed ₹100,00,00,000',
      'any.required': 'Property price is required'
    }),
  
  currency: Joi.string().valid('INR').default('INR'),
  
  priceType: Joi.string().valid('total', 'per_sqft').default('total'),
  
  rentAmount: Joi.number().min(5000).max(1000000).optional()
    .messages({
      'number.min': 'Rent amount must be at least ₹5,000',
      'number.max': 'Rent amount cannot exceed ₹10,00,000'
    }),
  
  securityDeposit: Joi.number().min(0).optional(),
  maintenanceCharges: Joi.number().min(0).optional(),
  
  type: Joi.string().valid('apartment', 'villa', 'house', 'office', 'building', 'land').required()
    .messages({
      'any.only': 'Property type must be one of: apartment, villa, house, office, building, land',
      'any.required': 'Property type is required'
    }),
  
  status: Joi.string().valid('for_sale', 'for_rent', 'sold', 'rented').default('for_sale'),
  
  category: Joi.string().valid('residential', 'commercial').required()
    .messages({
      'any.only': 'Category must be either residential or commercial',
      'any.required': 'Property category is required'
    }),
  
  address: Joi.string().min(5).max(200).required()
    .messages({
      'string.min': 'Address must be at least 5 characters long',
      'string.max': 'Address cannot exceed 200 characters',
      'any.required': 'Property address is required'
    }),
  
  city: Joi.string().min(2).max(50).required()
    .messages({
      'string.min': 'City must be at least 2 characters long',
      'string.max': 'City cannot exceed 50 characters',
      'any.required': 'City is required'
    }),
  
  state: Joi.string().min(2).max(50).required()
    .messages({
      'string.min': 'State must be at least 2 characters long',
      'string.max': 'State cannot exceed 50 characters',
      'any.required': 'State is required'
    }),
  
  pincode: Joi.string().pattern(/^[0-9]{6}$/).required()
    .messages({
      'string.pattern.base': 'Pincode must be exactly 6 digits',
      'any.required': 'Pincode is required'
    }),
  
  area: Joi.string().min(2).max(100).required()
    .messages({
      'string.min': 'Area must be at least 2 characters long',
      'string.max': 'Area cannot exceed 100 characters',
      'any.required': 'Area is required'
    }),
  
  bedrooms: Joi.number().min(0).max(20).optional(),
  bathrooms: Joi.number().min(0).max(20).optional(),
  
  areaSize: Joi.number().min(100).max(100000).required()
    .messages({
      'number.min': 'Area size must be at least 100 sq ft',
      'number.max': 'Area size cannot exceed 1,00,000 sq ft',
      'any.required': 'Area size is required'
    }),
  
  areaUnit: Joi.string().valid('sqft', 'sqm', 'acre').default('sqft'),
  
  furnishingStatus: Joi.string().valid('unfurnished', 'semi_furnished', 'fully_furnished').optional(),
  facing: Joi.string().valid('north', 'south', 'east', 'west', 'north_east', 'north_west', 'south_east', 'south_west').optional(),
  floorNumber: Joi.number().min(0).max(200).optional(),
  totalFloors: Joi.number().min(1).max(200).optional(),
  ageOfProperty: Joi.number().min(0).max(100).optional(),
  
  amenities: Joi.array().items(Joi.string()).optional(),
  images: Joi.array().items(Joi.object({
    url: Joi.string().uri().required(),
    caption: Joi.string().max(100).optional()
  })).optional()
});

// Agreement validation
const agreementSchema = Joi.object({
  propertyId: Joi.string().required()
    .messages({
      'any.required': 'Property ID is required'
    }),
  
  sellerId: Joi.string().required()
    .messages({
      'any.required': 'Seller ID is required'
    }),
  
  startDate: Joi.date().min('now').required()
    .messages({
      'date.min': 'Start date cannot be in the past',
      'any.required': 'Start date is required'
    }),
  
  endDate: Joi.date().greater(Joi.ref('startDate')).required()
    .messages({
      'date.greater': 'End date must be after start date',
      'any.required': 'End date is required'
    }),
  
  monthlyRent: Joi.number().min(5000).max(1000000).required()
    .messages({
      'number.min': 'Monthly rent must be at least ₹5,000',
      'number.max': 'Monthly rent cannot exceed ₹10,00,000',
      'any.required': 'Monthly rent is required'
    }),
  
  securityDeposit: Joi.number().min(0).required()
    .messages({
      'number.min': 'Security deposit cannot be negative',
      'any.required': 'Security deposit is required'
    }),
  
  agreementDocument: Joi.string().optional()
});

// Feedback validation
const feedbackSchema = Joi.object({
  propertyId: Joi.string().required()
    .messages({
      'any.required': 'Property ID is required'
    }),
  
  sellerId: Joi.string().required()
    .messages({
      'any.required': 'Seller ID is required'
    }),
  
  rating: Joi.number().min(1).max(5).required()
    .messages({
      'number.min': 'Rating must be at least 1 star',
      'number.max': 'Rating cannot exceed 5 stars',
      'any.required': 'Rating is required'
    }),
  
  title: Joi.string().min(5).max(100).required()
    .messages({
      'string.min': 'Feedback title must be at least 5 characters long',
      'string.max': 'Feedback title cannot exceed 100 characters',
      'any.required': 'Feedback title is required'
    }),
  
  comment: Joi.string().min(10).max(500).required()
    .messages({
      'string.min': 'Comment must be at least 10 characters long',
      'string.max': 'Comment cannot exceed 500 characters',
      'any.required': 'Comment is required'
    })
});

// Admin login validation
const adminLoginSchema = Joi.object({
  username: Joi.string().required()
    .messages({
      'any.required': 'Username is required'
    }),
  
  password: Joi.string().required()
    .messages({
      'any.required': 'Password is required'
    })
});

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  propertySchema,
  agreementSchema,
  feedbackSchema,
  adminLoginSchema
};