import type {
  AdCampaign,
  CalculatorInput,
  CalculatorResult,
  CampaignMetrics,
  CurrencyCode,
  DashboardKPIs,
  DateRangePreset,
  Expense,
  Order,
  Product,
} from "./types";
import { convertCurrency } from "./currency";

function sanitizeNumber(value: number, allowNegative = false): number {
  if (!Number.isFinite(value)) return 0;
  return allowNegative ? value : Math.max(0, value);
}

/**
 * Pure implementation of PRD §7.2 Profit Calculator formulas.
 * Handles zero and negative denominators safely without NaN/Infinity.
 */
export function calculateUnitEconomics(input: CalculatorInput): CalculatorResult {
  const sp = sanitizeNumber(input.sellingPrice);
  const pc = sanitizeNumber(input.productCost);
  const sc = sanitizeNumber(input.shippingCost);
  const feePct = Math.min(100, sanitizeNumber(input.paymentFeePct));
  const ac = sanitizeNumber(input.advertisingCost);
  const refundPct = Math.min(100, sanitizeNumber(input.refundAllowancePct));
  const oc = sanitizeNumber(input.otherCosts);
  const volume = Math.max(0, Math.floor(sanitizeNumber(input.orderVolume)));

  const paymentFee = sp * (feePct / 100);
  const refundAllowance = sp * (refundPct / 100);
  const nonAdCosts = pc + sc + paymentFee + refundAllowance + oc;
  const totalCostsPerOrder = nonAdCosts + ac;
  const profitPerOrder = sp - nonAdCosts - ac;

  const profitMarginPct = sp > 0 ? (profitPerOrder / sp) * 100 : null;
  const breakEvenAdSpend = sp - nonAdCosts;
  const breakEvenRoas = sp > 0 && breakEvenAdSpend > 0 ? sp / breakEvenAdSpend : null;

  const estimatedMonthlyRevenue = sp * volume;
  const estimatedMonthlyProfit = profitPerOrder * volume;

  let status: CalculatorResult["status"] = "invalid";
  if (sp > 0) {
    if (profitPerOrder > 0.005) status = "profitable";
    else if (profitPerOrder < -0.005) status = "unprofitable";
    else status = "breakeven";
  }

  return {
    revenuePerOrder: sp,
    paymentFee,
    refundAllowance,
    nonAdCosts,
    totalCostsPerOrder,
    advertisingCost: ac,
    profitPerOrder,
    profitMarginPct,
    breakEvenAdSpend,
    breakEvenRoas,
    estimatedMonthlyRevenue,
    estimatedMonthlyProfit,
    status,
  };
}

export function calculateProductEconomics(product: Product): CalculatorResult {
  return calculateUnitEconomics({
    sellingPrice: product.sellingPrice,
    productCost: product.purchaseCost,
    shippingCost: product.shippingCost,
    paymentFeePct: product.paymentFeePct,
    advertisingCost: product.advertisingCost,
    refundAllowancePct: product.refundAllowancePct,
    otherCosts: product.otherCosts,
    orderVolume: 100,
    currency: product.currency,
  });
}

/**
 * Pure implementation of PRD §9.3 Advertising Metrics.
 */
export function calculateCampaignMetrics(campaign: AdCampaign): CampaignMetrics {
  const spend = sanitizeNumber(campaign.totalSpend);
  const impressions = sanitizeNumber(campaign.impressions);
  const clicks = sanitizeNumber(campaign.clicks);
  const conversions = sanitizeNumber(campaign.conversions);
  const revenue = sanitizeNumber(campaign.revenueGenerated);

  return {
    roas: spend > 0 ? revenue / spend : null,
    cpa: conversions > 0 ? spend / conversions : null,
    cpc: clicks > 0 ? spend / clicks : null,
    ctrPct: impressions > 0 ? (clicks / impressions) * 100 : null,
    cvrPct: clicks > 0 ? (conversions / clicks) * 100 : null,
    netAdContribution: revenue - spend,
  };
}

export function calculateOrderProfit(order: Order): {
  grossRevenue: number;
  netRevenue: number;
  totalCosts: number;
  netProfit: number;
  marginPct: number | null;
} {
  if (order.status === "cancelled") {
    return {
      grossRevenue: 0,
      netRevenue: 0,
      totalCosts: 0,
      netProfit: 0,
      marginPct: null,
    };
  }

  const grossRevenue = sanitizeNumber(order.sellingPrice) * Math.max(1, order.quantity);
  const refund = sanitizeNumber(order.refundAmount);
  const netRevenue = Math.max(0, grossRevenue - refund);
  const productCosts = sanitizeNumber(order.productCost) * Math.max(1, order.quantity);
  const shipping = sanitizeNumber(order.shippingCost);
  const ad = sanitizeNumber(order.adCostAllocation);
  const fee = sanitizeNumber(order.paymentFee);
  const totalCosts = productCosts + shipping + ad + fee;
  const netProfit = netRevenue - totalCosts;

  return {
    grossRevenue,
    netRevenue,
    totalCosts,
    netProfit,
    marginPct: netRevenue > 0 ? (netProfit / netRevenue) * 100 : null,
  };
}

export function isWithinDatePreset(
  isoDate: string,
  preset: DateRangePreset,
  customFrom?: string,
  customTo?: string,
  now = new Date()
): boolean {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return false;

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

  switch (preset) {
    case "today":
      return date >= startOfToday && date <= endOfToday;
    case "yesterday": {
      const start = new Date(startOfToday);
      start.setDate(start.getDate() - 1);
      const end = new Date(startOfToday.getTime() - 1);
      return date >= start && date <= end;
    }
    case "7d": {
      const start = new Date(startOfToday);
      start.setDate(start.getDate() - 6);
      return date >= start && date <= endOfToday;
    }
    case "30d": {
      const start = new Date(startOfToday);
      start.setDate(start.getDate() - 29);
      return date >= start && date <= endOfToday;
    }
    case "this_month": {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      return date >= start && date <= endOfToday;
    }
    case "last_month": {
      const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const end = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
      return date >= start && date <= end;
    }
    case "custom": {
      const from = customFrom ? new Date(customFrom) : new Date(0);
      const to = customTo ? new Date(`${customTo}T23:59:59.999`) : endOfToday;
      return date >= from && date <= to;
    }
    default:
      return true;
  }
}

/**
 * Aggregates Dashboard KPIs across orders, ad campaigns, and non-order-allocated overhead expenses
 * so order-level COGS/shipping/ad/payment fees are NEVER double-counted (PRD §11).
 */
export function aggregateDashboardKPIs(params: {
  orders: Order[];
  campaigns: AdCampaign[];
  expenses: Expense[];
  targetCurrency: CurrencyCode;
}): DashboardKPIs {
  const { orders, campaigns, expenses, targetCurrency } = params;
  const activeOrders = orders.filter((o) => o.status !== "cancelled");

  let totalRevenue = 0;
  let totalProductCosts = 0;
  let totalShippingAndFees = 0;
  let allocatedAdCosts = 0;

  for (const order of activeOrders) {
    const qty = Math.max(1, order.quantity);
    const rev = Math.max(0, order.sellingPrice * qty - order.refundAmount);
    totalRevenue += convertCurrency(rev, order.currency, targetCurrency);
    totalProductCosts += convertCurrency(order.productCost * qty, order.currency, targetCurrency);
    totalShippingAndFees += convertCurrency(
      order.shippingCost + order.paymentFee,
      order.currency,
      targetCurrency
    );
    allocatedAdCosts += convertCurrency(order.adCostAllocation, order.currency, targetCurrency);
  }

  const campaignAdSpend = campaigns.reduce(
    (sum, c) => sum + convertCurrency(c.totalSpend, c.currency, targetCurrency),
    0
  );
  const totalAdvertisingCosts = campaignAdSpend > 0 ? campaignAdSpend : allocatedAdCosts;

  const totalConversions = campaigns.reduce((sum, c) => sum + c.conversions, 0);

  // Exclude order-allocated expense rows to avoid double-counting per PRD §11
  const overheadExpenses = expenses
    .filter((e) => !e.isOrderAllocated)
    .reduce((sum, e) => sum + convertCurrency(e.amount, e.currency, targetCurrency), 0);

  const totalExpenses = totalProductCosts + totalShippingAndFees + totalAdvertisingCosts + overheadExpenses;
  const netProfit = totalRevenue - totalExpenses;
  const totalOrders = activeOrders.length;

  return {
    totalRevenue,
    totalOrders,
    totalProductCosts,
    totalAdvertisingCosts,
    totalExpenses,
    netProfit,
    profitMarginPct: totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : null,
    averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : null,
    averageCpa:
      totalConversions > 0
        ? totalAdvertisingCosts / totalConversions
        : totalOrders > 0
          ? totalAdvertisingCosts / totalOrders
          : null,
    roas: totalAdvertisingCosts > 0 ? totalRevenue / totalAdvertisingCosts : null,
  };
}
