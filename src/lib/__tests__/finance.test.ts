import { describe, expect, it } from "vitest";
import {
  aggregateDashboardKPIs,
  calculateCampaignMetrics,
  calculateOrderProfit,
  calculateUnitEconomics,
  isWithinDatePreset,
} from "../finance";
import { buildCsv } from "../csv";
import type { AdCampaign, Expense, Order } from "../types";

describe("calculateUnitEconomics (PRD §7.2)", () => {
  it("computes accurate profit, margin, break-even ad spend, ROAS, and monthly profit", () => {
    const res = calculateUnitEconomics({
      sellingPrice: 50,
      productCost: 12,
      shippingCost: 5,
      paymentFeePct: 3, // $1.50
      advertisingCost: 10,
      refundAllowancePct: 4, // $2.00
      otherCosts: 1.5,
      orderVolume: 200,
      currency: "USD",
    });

    // NC = 12 + 5 + 1.5 + 2 + 1.5 = 22
    // Profit = 50 - 22 - 10 = 18
    // Margin = (18 / 50) * 100 = 36%
    // BEAS = 50 - 22 = 28
    // BE ROAS = 50 / 28 = 1.7857...
    expect(res.paymentFee).toBeCloseTo(1.5, 4);
    expect(res.refundAllowance).toBeCloseTo(2.0, 4);
    expect(res.nonAdCosts).toBeCloseTo(22.0, 4);
    expect(res.profitPerOrder).toBeCloseTo(18.0, 4);
    expect(res.profitMarginPct).toBeCloseTo(36.0, 4);
    expect(res.breakEvenAdSpend).toBeCloseTo(28.0, 4);
    expect(res.breakEvenRoas).toBeCloseTo(50 / 28, 4);
    expect(res.estimatedMonthlyProfit).toBeCloseTo(3600, 4);
    expect(res.status).toBe("profitable");
  });

  it("handles zero selling price and zero/negative break-even ad spend safely without NaN/Infinity", () => {
    const zeroPrice = calculateUnitEconomics({
      sellingPrice: 0,
      productCost: 10,
      shippingCost: 3,
      paymentFeePct: 2.9,
      advertisingCost: 5,
      refundAllowancePct: 2,
      otherCosts: 0,
      orderVolume: 100,
      currency: "USD",
    });

    expect(zeroPrice.profitMarginPct).toBeNull();
    expect(zeroPrice.breakEvenRoas).toBeNull();
    expect(zeroPrice.status).toBe("invalid");

    const underwater = calculateUnitEconomics({
      sellingPrice: 20,
      productCost: 18,
      shippingCost: 5,
      paymentFeePct: 3,
      advertisingCost: 4,
      refundAllowancePct: 5,
      otherCosts: 0,
      orderVolume: 50,
      currency: "USD",
    });

    expect(underwater.breakEvenAdSpend).toBeLessThan(0);
    expect(underwater.breakEvenRoas).toBeNull();
    expect(underwater.status).toBe("unprofitable");
  });
});

describe("calculateCampaignMetrics (PRD §9.3)", () => {
  it("computes ROAS, CPA, CPC, CTR, and CVR accurately", () => {
    const campaign: AdCampaign = {
      id: "c1",
      storeId: "s1",
      name: "Meta TOF",
      platform: "meta",
      startDate: "2026-11-01",
      totalSpend: 500,
      impressions: 20000,
      clicks: 400,
      conversions: 25,
      revenueGenerated: 2000,
      currency: "USD",
      status: "active",
    };

    const m = calculateCampaignMetrics(campaign);
    expect(m.roas).toBeCloseTo(4.0, 4);
    expect(m.cpa).toBeCloseTo(20.0, 4);
    expect(m.cpc).toBeCloseTo(1.25, 4);
    expect(m.ctrPct).toBeCloseTo(2.0, 4);
    expect(m.cvrPct).toBeCloseTo(6.25, 4);
  });
});

describe("aggregateDashboardKPIs (PRD §11 no double-counting)", () => {
  it("excludes order-allocated expenses when computing overhead so expenses are not double-counted", () => {
    const orders: Order[] = [
      {
        id: "o1",
        storeId: "s1",
        orderNumber: "#1001",
        customerName: "Alex",
        productName: "Desk Lamp",
        quantity: 1,
        sellingPrice: 100,
        productCost: 30,
        shippingCost: 10,
        adCostAllocation: 20,
        paymentFee: 3,
        refundAmount: 0,
        currency: "USD",
        orderDate: "2026-11-20",
        status: "delivered",
        refundStatus: "none",
      },
    ];

    const campaigns: AdCampaign[] = [
      {
        id: "c1",
        storeId: "s1",
        name: "Campaign 1",
        platform: "meta",
        startDate: "2026-11-01",
        totalSpend: 20,
        impressions: 1000,
        clicks: 50,
        conversions: 1,
        revenueGenerated: 100,
        currency: "USD",
        status: "active",
      },
    ];

    const expenses: Expense[] = [
      {
        id: "e1",
        storeId: "s1",
        title: "Shopify Plan",
        category: "store_subscriptions",
        amount: 10,
        currency: "USD",
        date: "2026-11-15",
        paymentMethod: "Card",
        isOrderAllocated: false,
      },
      {
        id: "e2",
        storeId: "s1",
        title: "Product Batch (already on order)",
        category: "product_purchases",
        amount: 30,
        currency: "USD",
        date: "2026-11-15",
        paymentMethod: "Card",
        isOrderAllocated: true,
      },
    ];

    const kpis = aggregateDashboardKPIs({
      orders,
      campaigns,
      expenses,
      targetCurrency: "USD",
    });

    // Revenue = 100
    // Expenses = 30 (product) + 10 (shipping) + 3 (fee) + 20 (ad) + 10 (overhead) = 73
    // Net Profit = 27
    expect(kpis.totalRevenue).toBeCloseTo(100, 4);
    expect(kpis.totalExpenses).toBeCloseTo(73, 4);
    expect(kpis.netProfit).toBeCloseTo(27, 4);
  });
});

describe("calculateOrderProfit, date presets & CSV escaping", () => {
  it("computes cancelled orders as zero revenue/profit and partial refunds accurately", () => {
    const cancelled: Order = {
      id: "o-c",
      storeId: "s1",
      orderNumber: "#C1",
      customerName: "Test",
      productName: "Item",
      quantity: 1,
      sellingPrice: 50,
      productCost: 15,
      shippingCost: 5,
      adCostAllocation: 10,
      paymentFee: 1.5,
      refundAmount: 0,
      currency: "USD",
      orderDate: "2026-11-25",
      status: "cancelled",
      refundStatus: "none",
    };
    expect(calculateOrderProfit(cancelled).netProfit).toBe(0);

    const partial: Order = { ...cancelled, status: "partially_refunded", refundAmount: 20 };
    // Net rev = 30, costs = 31.5 -> profit = -1.5
    expect(calculateOrderProfit(partial).netProfit).toBeCloseTo(-1.5, 4);
  });

  it("filters date presets and escapes RFC-4180 CSV cells properly", () => {
    const refNow = new Date("2026-11-27T12:00:00Z");
    expect(isWithinDatePreset("2026-11-27", "today", undefined, undefined, refNow)).toBe(true);
    expect(isWithinDatePreset("2026-11-26", "yesterday", undefined, undefined, refNow)).toBe(true);
    expect(isWithinDatePreset("2026-10-01", "7d", undefined, undefined, refNow)).toBe(false);

    const csv = buildCsv(["Name", "Notes"], [['Lamp, "Pro"', "Line1"]]);
    expect(csv).toBe('Name,Notes\r\n"Lamp, ""Pro""",Line1');
  });
});
