export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR" | "CAD" | "AUD";

export type DateRangePreset =
  | "today"
  | "yesterday"
  | "7d"
  | "30d"
  | "this_month"
  | "last_month"
  | "custom";

export interface CalculatorInput {
  sellingPrice: number;
  productCost: number;
  shippingCost: number;
  paymentFeePct: number;
  advertisingCost: number;
  refundAllowancePct: number;
  otherCosts: number;
  orderVolume: number;
  currency: CurrencyCode;
}

export interface CalculatorResult {
  revenuePerOrder: number;
  paymentFee: number;
  refundAllowance: number;
  nonAdCosts: number;
  totalCostsPerOrder: number;
  advertisingCost: number;
  profitPerOrder: number;
  profitMarginPct: number | null;
  breakEvenAdSpend: number;
  breakEvenRoas: number | null;
  estimatedMonthlyRevenue: number;
  estimatedMonthlyProfit: number;
  status: "profitable" | "breakeven" | "unprofitable" | "invalid";
}

export interface SavedScenario extends CalculatorInput {
  id: string;
  name: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductStatus =
  | "active"
  | "draft"
  | "testing"
  | "profitable"
  | "unprofitable"
  | "archived";

export interface Product {
  id: string;
  storeId: string;
  name: string;
  sku: string;
  description: string;
  supplierName: string;
  category: string;
  purchaseCost: number;
  shippingCost: number;
  sellingPrice: number;
  advertisingCost: number;
  paymentFeePct: number;
  refundAllowancePct: number;
  otherCosts: number;
  currency: CurrencyCode;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export type AdPlatform = "meta" | "tiktok" | "google" | "manual";
export type CampaignStatus = "active" | "paused" | "completed" | "draft";

export interface AdCampaign {
  id: string;
  storeId: string;
  productId?: string;
  name: string;
  platform: AdPlatform;
  startDate: string;
  endDate?: string;
  totalSpend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  revenueGenerated: number;
  currency: CurrencyCode;
  status: CampaignStatus;
}

export interface CampaignMetrics {
  roas: number | null;
  cpa: number | null;
  cpc: number | null;
  ctrPct: number | null;
  cvrPct: number | null;
  netAdContribution: number;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded"
  | "partially_refunded";

export type RefundStatus = "none" | "partial" | "full";

export interface Order {
  id: string;
  storeId: string;
  orderNumber: string;
  customerName: string;
  productId?: string;
  productName: string;
  quantity: number;
  sellingPrice: number;
  productCost: number;
  shippingCost: number;
  adCostAllocation: number;
  paymentFee: number;
  refundAmount: number;
  currency: CurrencyCode;
  orderDate: string;
  status: OrderStatus;
  refundStatus: RefundStatus;
}

export type ExpenseCategory =
  | "product_purchases"
  | "shipping"
  | "advertising"
  | "software_subscriptions"
  | "store_subscriptions"
  | "payment_gateway_fees"
  | "packaging"
  | "employee_expenses"
  | "other";

export interface Expense {
  id: string;
  storeId: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  currency: CurrencyCode;
  date: string;
  paymentMethod: string;
  notes?: string;
  /** True when already included in order-level COGS/shipping/ad/payment fees so dashboard avoids double-counting */
  isOrderAllocated: boolean;
}

export interface StoreProfile {
  id: string;
  name: string;
  platform: "shopify" | "woocommerce" | "custom" | "other";
  country: string;
  currency: CurrencyCode;
  experienceLevel: "beginner" | "intermediate" | "advanced" | "agency";
  monthlyOrderEstimate?: number;
}

export type PlanTier = "free" | "starter" | "pro";
export type BillingCycle = "monthly" | "yearly";

export interface UserSession {
  id: string;
  fullName: string;
  email: string;
  role: "user" | "admin";
  plan: PlanTier;
  billingCycle: BillingCycle;
  onboardingCompleted: boolean;
  emailVerified: boolean;
  isDemo: boolean;
}

export interface DashboardKPIs {
  totalRevenue: number;
  totalOrders: number;
  totalProductCosts: number;
  totalAdvertisingCosts: number;
  totalExpenses: number;
  netProfit: number;
  profitMarginPct: number | null;
  averageOrderValue: number | null;
  averageCpa: number | null;
  roas: number | null;
}

export type IntegrationProvider =
  | "shopify"
  | "woocommerce"
  | "meta_ads"
  | "tiktok_ads"
  | "google_ads"
  | "stripe"
  | "paypal";

export interface IntegrationItem {
  id: string;
  provider: IntegrationProvider;
  name: string;
  category: "ecommerce" | "advertising" | "payments";
  description: string;
  status: "connected" | "disconnected" | "error";
  autoSync: boolean;
  accountLabel?: string;
  permissions: string[];
  lastSyncedAt?: string;
  lastError?: string;
}

export interface SyncLogEntry {
  id: string;
  provider: IntegrationProvider;
  status: "success" | "failed";
  recordsSynced: number;
  message: string;
  timestamp: string;
}

export interface PaymentHistoryItem {
  id: string;
  invoiceNumber: string;
  plan: PlanTier;
  billingCycle: BillingCycle;
  amount: number;
  currency: CurrencyCode;
  status: "succeeded" | "failed" | "refunded";
  date: string;
}

export interface SupportTicket {
  id: string;
  type: "support" | "bug" | "feedback";
  subject: string;
  message: string;
  email: string;
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
}

export interface NotificationPreference {
  lowMarginThresholdPct: number;
  enableLowMarginAlert: boolean;
  enableNegativeProfitAlert: boolean;
  enableHighAdCostAlert: boolean;
  enableBeRoasWarning: boolean;
  enableRenewalReminder: boolean;
  enablePaymentFailureAlert: boolean;
  enableSyncFailureAlert: boolean;
  enableMonthlySummary: boolean;
}

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  plan: PlanTier;
  status: "active" | "suspended";
  storesCount: number;
  joinedAt: string;
}

export interface FeatureFlag {
  key: string;
  label: string;
  minPlan: PlanTier;
  enabled: boolean;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
}
