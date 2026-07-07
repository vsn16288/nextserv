export type UserRole = 
  | 'GUEST'
  | 'CUSTOMER'
  | 'PROVIDER'
  | 'MODERATOR'
  | 'SUPPORT_EXECUTIVE'
  | 'CITY_ADMIN'
  | 'COUNTRY_ADMIN'
  | 'SUPER_ADMIN';

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  avgHourlyRate: number;
  totalProviders: number;
  description: string;
  featured?: boolean;
}

export type SubscriptionPlanType = 'FREE_TRIAL' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';

export interface SubscriptionDetail {
  id: SubscriptionPlanType;
  name: string;
  price: number;
  interval: string;
  features: string[];
  recommended?: boolean;
  savings?: string;
}

export type KYCStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'UNSUBMITTED';

export interface ProviderProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  category: string;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  completedJobs: number;
  hourlyRate: number;
  distanceKm: number;
  avatar: string;
  verified: boolean;
  kycStatus: KYCStatus;
  emergencyService: boolean;
  availableNow: boolean;
  languages: string[];
  skills: string[];
  workingDays: string[];
  workingRadiusKm: number;
  subscriptionPlan: SubscriptionPlanType;
  subscriptionExpiry: string;
  bio: string;
  governmentIdUrl?: string;
  selfieUrl?: string;
  certificates?: string[];
}

export type JobRequestStatus = 'PENDING' | 'ACCEPTED' | 'CANCELLED' | 'CLOSED' | 'COMPLETED';

export interface JobRequest {
  id: string;
  category: string;
  title: string;
  description: string;
  customerName: string;
  customerPhone: string;
  address: string;
  status: JobRequestStatus;
  createdAt: string;
  timeoutSeconds: number;
  acceptedProviderId: string | null;
  acceptedProviderName?: string;
  budgetEstimate: string;
  lat?: number;
  lng?: number;
}

export interface Review {
  id: string;
  jobRequestId: string;
  providerId: string;
  providerName: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedJob: boolean;
  reported?: boolean;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: UserRole;
  action: string;
  target: string;
  ipAddress: string;
  status: 'SUCCESS' | 'WARNING' | 'BLOCKED';
}

export interface SystemHealthMetric {
  service: string;
  status: 'HEALTHY' | 'DEGRADED' | 'OFFLINE';
  latencyMs: number;
  details: string;
  lastChecked: string;
}

export interface FraudAlert {
  id: string;
  timestamp: string;
  entityId: string;
  entityName: string;
  entityType: 'PROVIDER' | 'CUSTOMER' | 'REQUEST';
  riskScore: number;
  verdict: 'SAFE' | 'SUSPICIOUS' | 'HIGH_RISK';
  reasons: string[];
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'BLOCKED';
}

export interface LanguageOption {
  code: string;
  name: string;
  native: string;
  flag: string;
}

export interface CountryOption {
  code: string;
  name: string;
  currency: string;
  currencySymbol: string;
  phonePrefix: string;
  flag: string;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  validUntil: string;
  maxUses: number;
  currentUses: number;
  active: boolean;
}
