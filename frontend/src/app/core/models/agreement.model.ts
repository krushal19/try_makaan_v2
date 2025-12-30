import { Property } from './property.model';

export interface RentAgreement {
  id: string;
  propertyId: string;
  property: Property;
  sellerId: string;
  customerId: string;
  
  // Agreement Details
  startDate: Date;
  endDate: Date;
  monthlyRent: number;
  securityDeposit: number;
  maintenanceCharges?: number;
  
  // Terms & Conditions
  terms: string[];
  specialConditions?: string;
  
  // Status
  status: 'draft' | 'pending' | 'active' | 'expired' | 'terminated' | 'renewed';
  
  // Documents
  agreementDocument?: string;
  signedDocument?: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  signedAt?: Date;
  
  // Renewal
  renewalRequested?: boolean;
  renewalDate?: Date;
  
  // Payment Tracking
  payments: AgreementPayment[];
}

export interface AgreementPayment {
  id: string;
  agreementId: string;
  amount: number;
  type: 'rent' | 'security_deposit' | 'maintenance' | 'penalty';
  dueDate: Date;
  paidDate?: Date;
  status: 'pending' | 'paid' | 'overdue' | 'partial';
  paymentMethod?: string;
  transactionId?: string;
}