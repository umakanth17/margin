"use client";

import React, { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/AppShell";
import { convertCurrency, formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import {
  aggregateDashboardKPIs,
  calculateCampaignMetrics,
  calculateProductEconomics,
  isWithinDatePreset,
} from "@/lib/finance";
import { useMargin } from "@/lib/store";

export default function AnalyticsPage() {
  const {
    currency,
    datePreset,
    customFrom,
    customTo,
    stores,
    activeStoreId,
    setActiveStoreId,
    products,
    campaigns,
    orders,
    expenses,
  } = useMargin();

  const [productFilter, setProductFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");

  const filteredOrders = useMemo(
    () =>
      orders.filter((o) => {
        const inDate = isWithinDatePreset(o.orderDate, datePreset, customFrom, customTo);
        const matchesProd = productFilter === "all" || o.productId === productFilter;
        return inDate && matchesProd;
      }),
    [orders, datePreset, customFrom, customTo, productFilter]
  );

  const filteredCampaigns = useMemo(
    () =>
      campaigns.filter((c) => {
        const matchesProd = productFilter === "all" || c.productId === productFilter;
        const matchesPlat = platformFilter === "all" || c.platform === platformFilter;
        return matchesProd && matchesPlat;
      }),
    [campaigns, productFilter, platformFilter]
  );

  const filteredExpenses = useMemo(
    () => expenses.filter((e) => isWithinDatePreset(e.date, datePreset, customFrom, customTo)),
    [expenses, datePreset, customFrom, customTo]
  );

  const kpis = useMemo(
    () =>
      aggregateDashboardKPIs({
        orders: filteredOrders,
        campaigns: filteredCampaigns,
        expenses: filteredExpenses,
        targetCurrency: currency,
      }),
    [filteredOrders, filteredCampaigns, filteredExpenses, currency]
  );

  const productMargins = useMemo(
    () =>
      products
        .filter((p) => productFilter === "all" || p.id === productFilter)
        .map((p) => {
          const econ = calculateProductEconomics(p);
          return {
            name: p.name,
            margin: Number((econ.profitMarginPct ?? 0).toFixed(1)),
            profit: Number(convertCurrency(econ.profitPerOrder, p.currency, currency).toFixed(2)),
          };
        }),
    [products, productFilter, currency]
  );

  const platformBreakdown = useMemo(() => {
    const groups = new Map<string, { platform: string; spend: number; revenue: number }>();
    for (const c of filteredCampaigns) {
      const cur = groups.get(c.platform) ?? { platform: c.platform.toUpperCase(), spend: 0, revenue: 0 };
      cur.spend += convertCurrency(c.totalSpend, c.currency, currency);
      cur.revenue += convertCurrency(c.revenueGenerated, c.currency, currency);
      groups.set(c.platform, cur);
    }
    return Array.from(groups.values());
  }, [filteredCampaigns, currency]);

  return (
    <AppShell
      title="Business Analytics"
      subtitle="Deep-dive revenue, profit, product, advertising, and cost-per-order analytics"
      showDateFilter
    >
      <div className="space-y-6">
        {/* Multi-dimension Filters (PRD §12) */}
        <div className="flex flex-wrap gap-3">
          <select
            value={activeStoreId}
            onChange={(e) => setActiveStoreId(e.target.value)}
            aria-label="Filter by store"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            {stores.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            aria-label="Filter by product"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            <option value="all">All products</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            aria-label="Filter by ad platform"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            <option value="all">All ad platforms</option>
            <option value="meta">Meta Ads</option>
            <option value="tiktok">TikTok Ads</option>
            <option value="google">Google Ads</option>
            <option value="manual">Manual</option>
          </select>
        </div>

        {/* Analytics Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-1">
            <p className="text-xs text-[var(--color-muted-foreground)]">Revenue &amp; Growth</p>
            <p className="text-2xl font-extrabold font-mono-num">{formatCurrency(kpis.totalRevenue, currency)}</p>
            <p className="text-xs text-[var(--color-primary)] dark:text-[var(--color-accent)] font-semibold">
              AOV {formatCurrency(kpis.averageOrderValue, currency)}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-1">
            <p className="text-xs text-[var(--color-muted-foreground)]">Estimated Net Profit</p>
            <p className="text-2xl font-extrabold font-mono-num">{formatCurrency(kpis.netProfit, currency, { showSign: true })}</p>
            <p className="text-xs text-[var(--color-muted-foreground)]">Margin {formatPercent(kpis.profitMarginPct)}</p>
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-1">
            <p className="text-xs text-[var(--color-muted-foreground)]">Advertising ROAS</p>
            <p className="text-2xl font-extrabold font-mono-num">{formatRoas(kpis.roas)}</p>
            <p className="text-xs text-[var(--color-muted-foreground)]">CPA {formatCurrency(kpis.averageCpa, currency)}</p>
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-1">
            <p className="text-xs text-[var(--color-muted-foreground)]">Cost Per Order</p>
            <p className="text-2xl font-extrabold font-mono-num">
              {kpis.totalOrders > 0 ? formatCurrency(kpis.totalExpenses / kpis.totalOrders, currency) : "—"}
            </p>
            <p className="text-xs text-[var(--color-muted-foreground)]">{kpis.totalOrders} active orders</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <h2 className="text-sm font-bold">Product Margin % Breakdown</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productMargins}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip />
                  <Bar dataKey="margin" name="Margin %" fill="#84CC16" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <h2 className="text-sm font-bold">Ad Spend vs Revenue by Channel</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="platform" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip formatter={(v: number) => formatCurrency(v, currency)} />
                  <Legend />
                  <Bar dataKey="spend" name="Spend" fill="#0D3B2E" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="revenue" name="Revenue" fill="#84CC16" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
          <h2 className="text-sm font-bold">Campaign Profitability Matrix</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-muted-foreground)]">
                  <th className="py-2 text-left">Campaign</th>
                  <th className="py-2 text-left">Platform</th>
                  <th className="py-2 text-right">Spend</th>
                  <th className="py-2 text-right">Revenue</th>
                  <th className="py-2 text-right">Net Ad Contribution</th>
                  <th className="py-2 text-right">ROAS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {filteredCampaigns.map((c) => {
                  const m = calculateCampaignMetrics(c);
                  return (
                    <tr key={c.id}>
                      <td className="py-2.5 font-semibold">{c.name}</td>
                      <td className="py-2.5 uppercase">{c.platform}</td>
                      <td className="py-2.5 text-right font-mono-num">
                        {formatCurrency(convertCurrency(c.totalSpend, c.currency, currency), currency)}
                      </td>
                      <td className="py-2.5 text-right font-mono-num">
                        {formatCurrency(convertCurrency(c.revenueGenerated, c.currency, currency), currency)}
                      </td>
                      <td className="py-2.5 text-right font-mono-num font-bold">
                        {formatCurrency(convertCurrency(m.netAdContribution, c.currency, currency), currency, { showSign: true })}
                      </td>
                      <td className="py-2.5 text-right font-mono-num font-bold">{formatRoas(m.roas)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
