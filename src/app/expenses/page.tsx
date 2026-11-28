"use client";

import React, { useMemo, useState } from "react";
import { Download, Info, Plus, Trash2, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { convertCurrency, formatCurrency } from "@/lib/currency";
import { isWithinDatePreset } from "@/lib/finance";
import { useMargin } from "@/lib/store";
import type { ExpenseCategory } from "@/lib/types";

const CATEGORIES: Array<{ value: ExpenseCategory; label: string }> = [
  { value: "product_purchases", label: "Product purchases" },
  { value: "shipping", label: "Shipping" },
  { value: "advertising", label: "Advertising" },
  { value: "software_subscriptions", label: "Software subscriptions" },
  { value: "store_subscriptions", label: "Store subscriptions" },
  { value: "payment_gateway_fees", label: "Payment gateway fees" },
  { value: "packaging", label: "Packaging" },
  { value: "employee_expenses", label: "Employee expenses" },
  { value: "other", label: "Other operating expenses" },
];

export default function ExpensesPage() {
  const { currency, datePreset, customFrom, customTo, expenses, upsertExpense, deleteExpense } =
    useMargin();
  const [catFilter, setCatFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "software_subscriptions" as ExpenseCategory,
    amount: 49,
    date: new Date().toISOString().slice(0, 10),
    paymentMethod: "Corporate Visa",
    notes: "",
    isOrderAllocated: false,
  });

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const matchesDate = isWithinDatePreset(e.date, datePreset, customFrom, customTo);
      const matchesCat = catFilter === "all" || e.category === catFilter;
      return matchesDate && matchesCat;
    });
  }, [expenses, datePreset, customFrom, customTo, catFilter]);

  const overheadTotal = useMemo(
    () =>
      filtered
        .filter((e) => !e.isOrderAllocated)
        .reduce((sum, e) => sum + convertCurrency(e.amount, e.currency, currency), 0),
    [filtered, currency]
  );

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    upsertExpense({ ...form, currency });
    setModalOpen(false);
    setForm({ ...form, title: "", notes: "" });
  }

  function exportExpenses() {
    const headers = [
      "Title",
      "Category",
      "Amount",
      "Currency",
      "Date",
      "Payment Method",
      "Order Allocated (No Double-Count)",
      "Notes",
    ];
    const rows = filtered.map((e) => [
      e.title,
      e.category,
      convertCurrency(e.amount, e.currency, currency).toFixed(2),
      currency,
      e.date,
      e.paymentMethod,
      e.isOrderAllocated ? "Yes" : "No",
      e.notes ?? "",
    ]);
    downloadCsv("margin-expenses.csv", buildCsv(headers, rows));
  }

  return (
    <AppShell
      title="Expense Management"
      subtitle="Track software, store subscriptions, packaging, payroll, and operating expenses"
      showDateFilter
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportExpenses}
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
            Add Expense
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-xs text-[var(--color-muted-foreground)] max-w-2xl">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
            <p>
              <strong>Double-Counting Guard:</strong> Items flagged as &ldquo;Order-Allocated&rdquo;
              remain visible here for bookkeeping but are excluded from Dashboard Net Profit
              deductions because they are already counted in order-level COGS, shipping, or ads.
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
              Period Operating Overhead
            </p>
            <p className="text-xl font-extrabold font-mono-num">
              {formatCurrency(overheadTotal, currency)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            aria-label="Filter by expense category"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/60 text-xs text-[var(--color-muted-foreground)]">
                  <th className="p-3.5 text-left font-semibold">Expense</th>
                  <th className="p-3.5 text-left font-semibold">Category</th>
                  <th className="p-3.5 text-left font-semibold">Date</th>
                  <th className="p-3.5 text-left font-semibold">Method</th>
                  <th className="p-3.5 text-left font-semibold">Accounting Scope</th>
                  <th className="p-3.5 text-right font-semibold">Amount</th>
                  <th className="p-3.5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {filtered.map((e) => (
                  <tr key={e.id}>
                    <td className="p-3.5">
                      <p className="font-bold">{e.title}</p>
                      {e.notes && (
                        <p className="text-xs text-[var(--color-muted-foreground)]">{e.notes}</p>
                      )}
                    </td>
                    <td className="p-3.5 text-xs">
                      {CATEGORIES.find((c) => c.value === e.category)?.label ?? e.category}
                    </td>
                    <td className="p-3.5 font-mono-num text-xs">{e.date}</td>
                    <td className="p-3.5 text-xs">{e.paymentMethod}</td>
                    <td className="p-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          e.isOrderAllocated
                            ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                            : "bg-[var(--color-accent)]/20 text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                        }`}
                      >
                        {e.isOrderAllocated ? "Order-Allocated" : "Operating Overhead"}
                      </span>
                    </td>
                    <td className="p-3.5 text-right font-mono-num font-bold">
                      {formatCurrency(convertCurrency(e.amount, e.currency, currency), currency)}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => deleteExpense(e.id)}
                        className="p-1.5 rounded-lg text-[var(--color-destructive)] hover:bg-[var(--color-destructive)]/10 cursor-pointer"
                        aria-label={`Delete ${e.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Add Business Expense</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">Expense Title</span>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">Category</span>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as ExpenseCategory })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-semibold">Amount ({currency})</span>
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: Number(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Date</span>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="font-semibold">Payment Method</span>
                <input
                  value={form.paymentMethod}
                  onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isOrderAllocated}
                  onChange={(e) => setForm({ ...form, isOrderAllocated: e.target.checked })}
                />
                <span>Already included in order-level costs (prevent double-counting)</span>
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
                Save Expense
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
