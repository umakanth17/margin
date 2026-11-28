"use client";

import React, { useMemo, useState } from "react";
import { Download, Plus, Search, Trash2, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { convertCurrency, formatCurrency, formatPercent } from "@/lib/currency";
import { calculateOrderProfit, isWithinDatePreset } from "@/lib/finance";
import { useMargin } from "@/lib/store";
import type { OrderStatus, RefundStatus } from "@/lib/types";

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
  "partially_refunded",
];

export default function OrdersPage() {
  const { currency, datePreset, customFrom, customTo, orders, upsertOrder, deleteOrder } = useMargin();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    orderNumber: "#MRG-4822",
    customerName: "",
    productName: "Magnetic Halo Desk Lamp",
    quantity: 1,
    sellingPrice: 54.99,
    productCost: 13.5,
    shippingCost: 5.8,
    adCostAllocation: 12.5,
    paymentFee: 1.6,
    refundAmount: 0,
    orderDate: new Date().toISOString().slice(0, 10),
    status: "confirmed" as OrderStatus,
    refundStatus: "none" as RefundStatus,
  });

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesDate = isWithinDatePreset(o.orderDate, datePreset, customFrom, customTo);
      const matchesStatus = statusFilter === "all" || o.status === statusFilter;
      const matchesQuery =
        !query.trim() ||
        o.orderNumber.toLowerCase().includes(query.toLowerCase()) ||
        o.customerName.toLowerCase().includes(query.toLowerCase()) ||
        o.productName.toLowerCase().includes(query.toLowerCase());
      return matchesDate && matchesStatus && matchesQuery;
    });
  }, [orders, datePreset, customFrom, customTo, statusFilter, query]);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    upsertOrder({ ...form, currency });
    setModalOpen(false);
  }

  function exportOrders() {
    const headers = [
      "Order ID",
      "Date",
      "Customer",
      "Product",
      "Qty",
      "Status",
      "Refund Status",
      "Net Revenue",
      "Total Costs",
      "Net Profit",
      "Margin %",
    ];
    const rows = filtered.map((o) => {
      const p = calculateOrderProfit(o);
      return [
        o.orderNumber,
        o.orderDate,
        o.customerName,
        o.productName,
        o.quantity,
        o.status,
        o.refundStatus,
        convertCurrency(p.netRevenue, o.currency, currency).toFixed(2),
        convertCurrency(p.totalCosts, o.currency, currency).toFixed(2),
        convertCurrency(p.netProfit, o.currency, currency).toFixed(2),
        p.marginPct !== null ? p.marginPct.toFixed(2) : "N/A",
      ];
    });
    downloadCsv("margin-orders.csv", buildCsv(headers, rows));
  }

  return (
    <AppShell
      title="Order Management"
      subtitle="Track customer orders, refunds, and per-order net profitability"
      showDateFilter
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportOrders}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-1.5 text-xs font-bold text-[var(--color-on-accent)] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Order
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-foreground)]" />
            <input
              type="search"
              placeholder="Search order ID, customer, or product..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter orders by status"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            <option value="all">All statuses</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace("_", " ")}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/60 text-xs text-[var(--color-muted-foreground)]">
                  <th className="p-3.5 text-left font-semibold">Order</th>
                  <th className="p-3.5 text-left font-semibold">Product</th>
                  <th className="p-3.5 text-left font-semibold">Date</th>
                  <th className="p-3.5 text-left font-semibold">Status</th>
                  <th className="p-3.5 text-right font-semibold">Net Revenue</th>
                  <th className="p-3.5 text-right font-semibold">Costs</th>
                  <th className="p-3.5 text-right font-semibold">Net Profit</th>
                  <th className="p-3.5 text-right font-semibold">Margin</th>
                  <th className="p-3.5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {filtered.map((o) => {
                  const p = calculateOrderProfit(o);
                  const profit = convertCurrency(p.netProfit, o.currency, currency);
                  return (
                    <tr key={o.id}>
                      <td className="p-3.5">
                        <p className="font-bold font-mono-num">{o.orderNumber}</p>
                        <p className="text-xs text-[var(--color-muted-foreground)]">{o.customerName}</p>
                      </td>
                      <td className="p-3.5">
                        <p className="font-medium">{o.productName}</p>
                        <p className="text-xs text-[var(--color-muted-foreground)]">Qty {o.quantity}</p>
                      </td>
                      <td className="p-3.5 font-mono-num text-xs">{o.orderDate}</td>
                      <td className="p-3.5">
                        <span className="rounded-full bg-[var(--color-muted)] px-2.5 py-0.5 text-[11px] font-semibold uppercase">
                          {o.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="p-3.5 text-right font-mono-num">
                        {formatCurrency(convertCurrency(p.netRevenue, o.currency, currency), currency)}
                      </td>
                      <td className="p-3.5 text-right font-mono-num">
                        {formatCurrency(convertCurrency(p.totalCosts, o.currency, currency), currency)}
                      </td>
                      <td
                        className={`p-3.5 text-right font-mono-num font-bold ${
                          profit >= 0
                            ? "text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                            : "text-[var(--color-destructive)]"
                        }`}
                      >
                        {formatCurrency(profit, currency, { showSign: true })}
                      </td>
                      <td className="p-3.5 text-right font-mono-num">{formatPercent(p.marginPct)}</td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => deleteOrder(o.id)}
                          className="p-1.5 rounded-lg text-[var(--color-destructive)] hover:bg-[var(--color-destructive)]/10 cursor-pointer"
                          aria-label={`Delete order ${o.orderNumber}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Add Order</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-semibold">Order ID</span>
                <input
                  required
                  value={form.orderNumber}
                  onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Customer Name</span>
                <input
                  required
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">Product Name</span>
                <input
                  required
                  value={form.productName}
                  onChange={(e) => setForm({ ...form, productName: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Selling Price</span>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.sellingPrice}
                  onChange={(e) => setForm({ ...form, sellingPrice: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Product Cost</span>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.productCost}
                  onChange={(e) => setForm({ ...form, productCost: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Shipping Cost</span>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.shippingCost}
                  onChange={(e) => setForm({ ...form, shippingCost: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Ad Cost Allocation</span>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.adCostAllocation}
                  onChange={(e) => setForm({ ...form, adCostAllocation: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Order Status</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as OrderStatus })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Order Date</span>
                <input
                  type="date"
                  value={form.orderDate}
                  onChange={(e) => setForm({ ...form, orderDate: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-xs font-bold text-[var(--color-on-accent)] cursor-pointer"
              >
                Save Order
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
