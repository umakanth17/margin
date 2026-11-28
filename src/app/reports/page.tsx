"use client";

import React, { useMemo, useState } from "react";
import { Download, FileSpreadsheet, Printer } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { convertCurrency, formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import {
  aggregateDashboardKPIs,
  calculateCampaignMetrics,
  calculateOrderProfit,
  calculateProductEconomics,
  isWithinDatePreset,
} from "@/lib/finance";
import { useMargin } from "@/lib/store";

type ReportType =
  | "pnl_summary"
  | "product_profitability"
  | "advertising"
  | "orders"
  | "expenses"
  | "monthly_performance"
  | "custom_range";

const REPORT_OPTIONS: Array<{ id: ReportType; label: string }> = [
  { id: "pnl_summary", label: "Profit & Loss Summary" },
  { id: "product_profitability", label: "Product Profitability Report" },
  { id: "advertising", label: "Advertising Report" },
  { id: "orders", label: "Order Report" },
  { id: "expenses", label: "Expense Report" },
  { id: "monthly_performance", label: "Monthly Performance Report" },
  { id: "custom_range", label: "Custom Date-Range Report" },
];

export default function ReportsPage() {
  const {
    currency,
    datePreset,
    customFrom,
    customTo,
    stores,
    activeStoreId,
    products,
    campaigns,
    orders,
    expenses,
  } = useMargin();

  const [reportType, setReportType] = useState<ReportType>("pnl_summary");
  const activeStore = stores.find((s) => s.id === activeStoreId) ?? stores[0];

  const filteredOrders = useMemo(
    () => orders.filter((o) => isWithinDatePreset(o.orderDate, datePreset, customFrom, customTo)),
    [orders, datePreset, customFrom, customTo]
  );
  const filteredExpenses = useMemo(
    () => expenses.filter((e) => isWithinDatePreset(e.date, datePreset, customFrom, customTo)),
    [expenses, datePreset, customFrom, customTo]
  );

  const kpis = useMemo(
    () =>
      aggregateDashboardKPIs({
        orders: filteredOrders,
        campaigns,
        expenses: filteredExpenses,
        targetCurrency: currency,
      }),
    [filteredOrders, campaigns, filteredExpenses, currency]
  );

  const reportData = useMemo(() => {
    switch (reportType) {
      case "product_profitability":
        return {
          headers: ["Product", "SKU", "Status", "Price", "Profit / Order", "Margin %", "BE ROAS"],
          rows: products.map((p) => {
            const e = calculateProductEconomics(p);
            return [
              p.name,
              p.sku,
              p.status,
              formatCurrency(convertCurrency(p.sellingPrice, p.currency, currency), currency),
              formatCurrency(convertCurrency(e.profitPerOrder, p.currency, currency), currency, { showSign: true }),
              formatPercent(e.profitMarginPct),
              formatRoas(e.breakEvenRoas),
            ];
          }),
        };
      case "advertising":
        return {
          headers: ["Campaign", "Platform", "Spend", "Revenue", "ROAS", "CPA", "CTR %"],
          rows: campaigns.map((c) => {
            const m = calculateCampaignMetrics(c);
            return [
              c.name,
              c.platform.toUpperCase(),
              formatCurrency(convertCurrency(c.totalSpend, c.currency, currency), currency),
              formatCurrency(convertCurrency(c.revenueGenerated, c.currency, currency), currency),
              formatRoas(m.roas),
              m.cpa !== null ? formatCurrency(convertCurrency(m.cpa, c.currency, currency), currency) : "N/A",
              formatPercent(m.ctrPct),
            ];
          }),
        };
      case "orders":
        return {
          headers: ["Order ID", "Date", "Customer", "Product", "Status", "Revenue", "Net Profit"],
          rows: filteredOrders.map((o) => {
            const p = calculateOrderProfit(o);
            return [
              o.orderNumber,
              o.orderDate,
              o.customerName,
              o.productName,
              o.status,
              formatCurrency(convertCurrency(p.netRevenue, o.currency, currency), currency),
              formatCurrency(convertCurrency(p.netProfit, o.currency, currency), currency, { showSign: true }),
            ];
          }),
        };
      case "expenses":
        return {
          headers: ["Title", "Category", "Date", "Scope", "Amount"],
          rows: filteredExpenses.map((e) => [
            e.title,
            e.category.replace("_", " "),
            e.date,
            e.isOrderAllocated ? "Order-Allocated" : "Operating Overhead",
            formatCurrency(convertCurrency(e.amount, e.currency, currency), currency),
          ]),
        };
      default:
        return {
          headers: ["KPI / Line Item", "Value"],
          rows: [
            ["Business / Store", activeStore?.name ?? "Margin Store"],
            ["Reporting Period", datePreset],
            ["Currency", currency],
            ["Total Revenue", formatCurrency(kpis.totalRevenue, currency)],
            ["Total Orders", String(kpis.totalOrders)],
            ["Total Product Costs", formatCurrency(kpis.totalProductCosts, currency)],
            ["Total Advertising Costs", formatCurrency(kpis.totalAdvertisingCosts, currency)],
            ["Total Combined Costs & Overhead", formatCurrency(kpis.totalExpenses, currency)],
            ["Estimated Net Profit", formatCurrency(kpis.netProfit, currency, { showSign: true })],
            ["Profit Margin", formatPercent(kpis.profitMarginPct)],
            ["Average Order Value", formatCurrency(kpis.averageOrderValue, currency)],
            ["Blended ROAS", formatRoas(kpis.roas)],
          ],
        };
    }
  }, [reportType, products, campaigns, filteredOrders, filteredExpenses, currency, activeStore, datePreset, kpis]);

  function exportCsv() {
    downloadCsv(`margin-${reportType}-${datePreset}.csv`, buildCsv(reportData.headers, reportData.rows));
  }

  function exportExcelXml() {
    const rowsHtml = [reportData.headers, ...reportData.rows]
      .map(
        (r) =>
          `<tr>${r
            .map((cell) => `<td>${String(cell).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</td>`)
            .join("")}</tr>`
      )
      .join("");
    const html = `<html><head><meta charset="utf-8" /></head><body><table>${rowsHtml}</table></body></html>`;
    const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `margin-${reportType}-${datePreset}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <AppShell
      title="Reports & Exports"
      subtitle="Generate P&L, product, ad, order, expense, and monthly reports in CSV, Excel, or PDF"
      showDateFilter
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            PDF / Print
          </button>
          <button
            type="button"
            onClick={exportExcelXml}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
            Excel (.xls)
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-1.5 text-xs font-bold text-[var(--color-on-accent)] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            CSV
          </button>
        </div>
      }
    >
      <div className="space-y-6 max-w-5xl">
        <div className="flex flex-wrap gap-2">
          {REPORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setReportType(opt.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                reportType === opt.id
                  ? "bg-[var(--color-primary)] text-[var(--color-on-primary)] border-[var(--color-primary)]"
                  : "bg-[var(--color-card)] border-[var(--color-border)] text-[var(--color-muted-foreground)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border)] pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
                {REPORT_OPTIONS.find((r) => r.id === reportType)?.label}
              </p>
              <h2 className="text-2xl font-extrabold mt-1">{activeStore?.name}</h2>
              <p className="text-xs text-[var(--color-muted-foreground)] mt-1">
                Period: <span className="font-semibold">{datePreset}</span> · Currency:{" "}
                <span className="font-mono-num font-semibold">{currency}</span>
              </p>
            </div>
            <p className="text-xs text-[var(--color-muted-foreground)] font-mono-num">
              Generated: {new Date().toISOString().slice(0, 10)}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-muted-foreground)]">
                  {reportData.headers.map((h) => (
                    <th key={h} className="py-2.5 px-3 text-left font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {reportData.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 px-3 ${cIdx > 0 ? "font-mono-num" : "font-medium"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
