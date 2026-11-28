"use client";

import React, { useMemo, useState } from "react";
import { Download, Eye, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { convertCurrency, formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import { calculateProductEconomics } from "@/lib/finance";
import { useMargin } from "@/lib/store";
import type { Product, ProductStatus } from "@/lib/types";

const STATUSES: ProductStatus[] = [
  "active",
  "draft",
  "testing",
  "profitable",
  "unprofitable",
  "archived",
];

const EMPTY_FORM = {
  name: "",
  sku: "",
  description: "",
  supplierName: "",
  category: "General",
  purchaseCost: 12,
  shippingCost: 5,
  sellingPrice: 45,
  advertisingCost: 10,
  paymentFeePct: 2.9,
  refundAllowancePct: 3,
  otherCosts: 1,
  status: "testing" as ProductStatus,
};

export default function ProductsPage() {
  const { currency, products, upsertProduct, deleteProduct } = useMargin();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"profit_desc" | "profit_asc" | "margin_desc">("profit_desc");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [limitError, setLimitError] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const enriched = useMemo(() => {
    return products
      .map((p) => {
        const econ = calculateProductEconomics(p);
        return {
          product: p,
          profit: convertCurrency(econ.profitPerOrder, p.currency, currency),
          margin: econ.profitMarginPct ?? -999,
          beRoas: econ.breakEvenRoas,
        };
      })
      .filter(({ product }) => {
        const matchesQuery =
          !query.trim() ||
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.sku.toLowerCase().includes(query.toLowerCase()) ||
          product.supplierName.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = statusFilter === "all" || product.status === statusFilter;
        return matchesQuery && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "profit_asc") return a.profit - b.profit;
        if (sortBy === "margin_desc") return b.margin - a.margin;
        return b.profit - a.profit;
      });
  }, [products, query, statusFilter, sortBy, currency]);

  function openCreate() {
    setEditingId(undefined);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  }

  function openEdit(p: Product) {
    setEditingId(p.id);
    setForm({
      name: p.name,
      sku: p.sku,
      description: p.description,
      supplierName: p.supplierName,
      category: p.category,
      purchaseCost: p.purchaseCost,
      shippingCost: p.shippingCost,
      sellingPrice: p.sellingPrice,
      advertisingCost: p.advertisingCost,
      paymentFeePct: p.paymentFeePct,
      refundAllowancePct: p.refundAllowancePct,
      otherCosts: p.otherCosts,
      status: p.status,
    });
    setModalOpen(true);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const res = upsertProduct({ ...form, currency }, editingId);
    if (!res.ok) {
      setLimitError(res.error ?? "Plan limit reached.");
      return;
    }
    setLimitError(null);
    setModalOpen(false);
  }

  function exportProducts() {
    const headers = [
      "Name",
      "SKU",
      "Supplier",
      "Category",
      "Status",
      "Currency",
      "Selling Price",
      "Purchase Cost",
      "Shipping Cost",
      "Ad Cost",
      "Profit / Order",
      "Margin %",
    ];
    const rows = enriched.map(({ product, profit, margin }) => [
      product.name,
      product.sku,
      product.supplierName,
      product.category,
      product.status,
      currency,
      convertCurrency(product.sellingPrice, product.currency, currency).toFixed(2),
      convertCurrency(product.purchaseCost, product.currency, currency).toFixed(2),
      convertCurrency(product.shippingCost, product.currency, currency).toFixed(2),
      convertCurrency(product.advertisingCost, product.currency, currency).toFixed(2),
      profit.toFixed(2),
      margin > -900 ? margin.toFixed(2) : "N/A",
    ]);
    downloadCsv("margin-products.csv", buildCsv(headers, rows));
  }

  return (
    <AppShell
      title="Product Manager"
      subtitle="Manage SKUs, supplier costs, unit margins, and profitability status"
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportProducts}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-1.5 text-xs font-bold text-[var(--color-on-accent)] hover:opacity-90 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Product
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-foreground)]" />
            <input
              type="search"
              placeholder="Search products, SKU, or supplier..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by product status"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            <option value="all">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort products"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            <option value="profit_desc">Highest Profit</option>
            <option value="profit_asc">Lowest Profit</option>
            <option value="margin_desc">Highest Margin %</option>
          </select>
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/60 text-xs text-[var(--color-muted-foreground)]">
                  <th className="p-3.5 text-left font-semibold">Product</th>
                  <th className="p-3.5 text-left font-semibold">Status</th>
                  <th className="p-3.5 text-right font-semibold">Price</th>
                  <th className="p-3.5 text-right font-semibold">COGS + Ship</th>
                  <th className="p-3.5 text-right font-semibold">Ad Cost</th>
                  <th className="p-3.5 text-right font-semibold">Profit / Order</th>
                  <th className="p-3.5 text-right font-semibold">Margin</th>
                  <th className="p-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {enriched.map(({ product, profit, margin }) => (
                  <tr key={product.id} className="hover:bg-[var(--color-muted)]/30">
                    <td className="p-3.5">
                      <p className="font-bold">{product.name}</p>
                      <p className="text-xs text-[var(--color-muted-foreground)]">
                        {product.sku} · {product.supplierName || "No supplier"}
                      </p>
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          product.status === "profitable"
                            ? "bg-[var(--color-accent)]/25 text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                            : product.status === "unprofitable"
                              ? "bg-[var(--color-destructive)]/15 text-[var(--color-destructive)]"
                              : "bg-[var(--color-muted)] text-[var(--color-muted-foreground)]"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right font-mono-num">
                      {formatCurrency(convertCurrency(product.sellingPrice, product.currency, currency), currency)}
                    </td>
                    <td className="p-3.5 text-right font-mono-num">
                      {formatCurrency(
                        convertCurrency(product.purchaseCost + product.shippingCost, product.currency, currency),
                        currency
                      )}
                    </td>
                    <td className="p-3.5 text-right font-mono-num">
                      {formatCurrency(convertCurrency(product.advertisingCost, product.currency, currency), currency)}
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
                    <td className="p-3.5 text-right font-mono-num">
                      {margin > -900 ? formatPercent(margin) : "N/A"}
                    </td>
                    <td className="p-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setDetailProduct(product)}
                          className="p-1.5 rounded-lg hover:bg-[var(--color-muted)] cursor-pointer"
                          aria-label={`View ${product.name}`}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(product)}
                          className="p-1.5 rounded-lg hover:bg-[var(--color-muted)] cursor-pointer"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          className="p-1.5 rounded-lg hover:bg-[var(--color-destructive)]/10 text-[var(--color-destructive)] cursor-pointer"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{editingId ? "Edit Product" : "Add Product"}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            {limitError && (
              <p className="rounded-lg bg-[var(--color-destructive)]/10 px-3 py-2 text-xs font-semibold text-[var(--color-destructive)]">
                {limitError}
              </p>
            )}
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">Product Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">SKU</span>
                <input
                  required
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Supplier</span>
                <input
                  value={form.supplierName}
                  onChange={(e) => setForm({ ...form, supplierName: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Selling Price ({currency})</span>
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
                <span className="font-semibold">Purchase Cost</span>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.purchaseCost}
                  onChange={(e) => setForm({ ...form, purchaseCost: Number(e.target.value) || 0 })}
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
                <span className="font-semibold">Advertising Cost / Order</span>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.advertisingCost}
                  onChange={(e) => setForm({ ...form, advertisingCost: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Status</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as ProductStatus })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Category</span>
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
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
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Product Detail Drawer */}
      {detailProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono-num text-[var(--color-muted-foreground)]">
                  {detailProduct.sku}
                </p>
                <h2 className="text-lg font-bold">{detailProduct.name}</h2>
              </div>
              <button type="button" onClick={() => setDetailProduct(null)} className="p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-[var(--color-muted-foreground)]">
              {detailProduct.description || "No description added."}
            </p>
            {(() => {
              const econ = calculateProductEconomics(detailProduct);
              return (
                <div className="grid grid-cols-2 gap-3 rounded-xl bg-[var(--color-muted)]/60 p-4 text-xs">
                  <div>
                    <p className="text-[var(--color-muted-foreground)]">Profit / Order</p>
                    <p className="text-base font-bold font-mono-num">
                      {formatCurrency(econ.profitPerOrder, detailProduct.currency, { showSign: true })}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--color-muted-foreground)]">Profit Margin</p>
                    <p className="text-base font-bold font-mono-num">
                      {formatPercent(econ.profitMarginPct)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--color-muted-foreground)]">Break-Even ROAS</p>
                    <p className="text-base font-bold font-mono-num">
                      {formatRoas(econ.breakEvenRoas)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--color-muted-foreground)]">Est. 100 Orders</p>
                    <p className="text-base font-bold font-mono-num">
                      {formatCurrency(econ.estimatedMonthlyProfit, detailProduct.currency)}
                    </p>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </AppShell>
  );
}
