"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Info,
  RotateCcw,
  Save,
  Trash2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import { calculateUnitEconomics } from "@/lib/finance";
import { useMargin } from "@/lib/store";
import type { CalculatorInput, SavedScenario } from "@/lib/types";

const DEFAULT_INPUT: Omit<CalculatorInput, "currency"> = {
  sellingPrice: 54.99,
  productCost: 13.5,
  shippingCost: 5.8,
  paymentFeePct: 2.9,
  advertisingCost: 12.5,
  refundAllowancePct: 3.5,
  otherCosts: 1.2,
  orderVolume: 300,
};

export default function CalculatorPage() {
  const { currency, setCurrency, scenarios, saveScenario, deleteScenario } = useMargin();

  const [scenarioName, setScenarioName] = useState("New Product Scenario");
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<Omit<CalculatorInput, "currency">>(DEFAULT_INPUT);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<SavedScenario | null>(null);

  useEffect(() => {
    if (!statusNotice) return;
    const t = setTimeout(() => setStatusNotice(null), 3200);
    return () => clearTimeout(t);
  }, [statusNotice]);

  const result = useMemo(
    () => calculateUnitEconomics({ ...form, currency }),
    [form, currency]
  );

  const breakdownData = useMemo(
    () => [
      { name: "Product", value: Number(form.productCost.toFixed(2)), fill: "#0D3B2E" },
      { name: "Shipping", value: Number(form.shippingCost.toFixed(2)), fill: "#1D5E4A" },
      { name: "Pay Fee", value: Number(result.paymentFee.toFixed(2)), fill: "#3B8269" },
      { name: "Refunds", value: Number(result.refundAllowance.toFixed(2)), fill: "#D97706" },
      { name: "Other", value: Number(form.otherCosts.toFixed(2)), fill: "#64748B" },
      { name: "Ad Spend", value: Number(form.advertisingCost.toFixed(2)), fill: "#0284C7" },
      {
        name: "Net Profit",
        value: Number(result.profitPerOrder.toFixed(2)),
        fill: result.profitPerOrder >= 0 ? "#84CC16" : "#DC2626",
      },
    ],
    [form, result]
  );

  const sensitivityRows = useMemo(() => {
    const adDeltas = [-4, -2, 0, 2, 4];
    const priceDeltas = [-5, 0, 5];
    return adDeltas.map((adDelta) => {
      const testAd = Math.max(0, form.advertisingCost + adDelta);
      return {
        adSpend: testAd,
        cells: priceDeltas.map((pDelta) => {
          const testPrice = Math.max(0, form.sellingPrice + pDelta);
          const r = calculateUnitEconomics({
            ...form,
            sellingPrice: testPrice,
            advertisingCost: testAd,
            currency,
          });
          return {
            price: testPrice,
            profit: r.profitPerOrder,
            margin: r.profitMarginPct,
          };
        }),
      };
    });
  }, [form, currency]);

  function updateField<K extends keyof typeof form>(key: K, raw: string) {
    const num = Number(raw);
    setForm((prev) => ({
      ...prev,
      [key]: Number.isFinite(num) && num >= 0 ? num : 0,
    }));
  }

  function handleSave(asNew = false) {
    const cleanName = scenarioName.trim() || "Untitled Scenario";
    const saved = saveScenario(
      {
        ...form,
        currency,
        name: cleanName,
      },
      asNew ? undefined : editingId
    );
    setEditingId(saved.id);
    setStatusNotice(asNew ? `Saved new scenario "${cleanName}"` : `Updated "${cleanName}"`);
  }

  function loadScenario(s: SavedScenario) {
    setEditingId(s.id);
    setScenarioName(s.name);
    setCurrency(s.currency);
    setForm({
      sellingPrice: s.sellingPrice,
      productCost: s.productCost,
      shippingCost: s.shippingCost,
      paymentFeePct: s.paymentFeePct,
      advertisingCost: s.advertisingCost,
      refundAllowancePct: s.refundAllowancePct,
      otherCosts: s.otherCosts,
      orderVolume: s.orderVolume,
    });
    setStatusNotice(`Loaded "${s.name}"`);
  }

  function handleExportCsv() {
    const headers = [
      "Scenario",
      "Currency",
      "Selling Price",
      "Product Cost",
      "Shipping Cost",
      "Payment Fee %",
      "Payment Fee Amount",
      "Refund Allowance %",
      "Refund Allowance Amount",
      "Other Costs",
      "Non-Ad Costs",
      "Ad Cost / Order",
      "Total Costs / Order",
      "Profit / Order",
      "Profit Margin %",
      "Break-Even Ad Spend",
      "Break-Even ROAS",
      "Order Volume",
      "Est. Monthly Profit",
    ];
    const currentRow = [
      scenarioName,
      currency,
      form.sellingPrice.toFixed(2),
      form.productCost.toFixed(2),
      form.shippingCost.toFixed(2),
      form.paymentFeePct.toFixed(2),
      result.paymentFee.toFixed(2),
      form.refundAllowancePct.toFixed(2),
      result.refundAllowance.toFixed(2),
      form.otherCosts.toFixed(2),
      result.nonAdCosts.toFixed(2),
      form.advertisingCost.toFixed(2),
      result.totalCostsPerOrder.toFixed(2),
      result.profitPerOrder.toFixed(2),
      result.profitMarginPct !== null ? result.profitMarginPct.toFixed(2) : "N/A",
      result.breakEvenAdSpend.toFixed(2),
      result.breakEvenRoas !== null ? result.breakEvenRoas.toFixed(2) : "N/A",
      form.orderVolume,
      result.estimatedMonthlyProfit.toFixed(2),
    ];

    const savedRows = scenarios.map((s) => {
      const r = calculateUnitEconomics(s);
      return [
        s.name,
        s.currency,
        s.sellingPrice.toFixed(2),
        s.productCost.toFixed(2),
        s.shippingCost.toFixed(2),
        s.paymentFeePct.toFixed(2),
        r.paymentFee.toFixed(2),
        s.refundAllowancePct.toFixed(2),
        r.refundAllowance.toFixed(2),
        s.otherCosts.toFixed(2),
        r.nonAdCosts.toFixed(2),
        s.advertisingCost.toFixed(2),
        r.totalCostsPerOrder.toFixed(2),
        r.profitPerOrder.toFixed(2),
        r.profitMarginPct !== null ? r.profitMarginPct.toFixed(2) : "N/A",
        r.breakEvenAdSpend.toFixed(2),
        r.breakEvenRoas !== null ? r.breakEvenRoas.toFixed(2) : "N/A",
        s.orderVolume,
        r.estimatedMonthlyProfit.toFixed(2),
      ];
    });

    const csv = buildCsv(headers, [currentRow, ...savedRows]);
    downloadCsv(`margin-scenarios-${new Date().toISOString().slice(0, 10)}.csv`, csv);
    setStatusNotice("Exported calculator & scenarios CSV");
  }

  function handleReset() {
    setEditingId(undefined);
    setScenarioName("New Product Scenario");
    setForm(DEFAULT_INPUT);
    setStatusNotice("Calculator reset to defaults");
  }

  return (
    <AppShell
      title="Profit Calculator"
      subtitle="Model unit economics, break-even ROAS, and monthly profit estimates"
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      }
    >
      {statusNotice && (
        <div className="mb-4 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent)]/15 px-4 py-2.5 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" aria-hidden="true" />
          <span>{statusNotice}</span>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Cost Inputs */}
        <section className="lg:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-5 lg:sticky lg:top-22">
          <div className="space-y-1.5">
            <label htmlFor="scenario-name" className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)]">
              Scenario Name
            </label>
            <input
              id="scenario-name"
              type="text"
              value={scenarioName}
              onChange={(e) => setScenarioName(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <NumberField
              id="sp"
              label="Selling Price"
              value={form.sellingPrice}
              onChange={(v) => updateField("sellingPrice", v)}
              hint="Customer checkout price"
            />
            <NumberField
              id="vol"
              label="Monthly Order Volume"
              value={form.orderVolume}
              step="10"
              onChange={(v) => updateField("orderVolume", v)}
              hint="Expected units / mo"
            />
            <NumberField
              id="pc"
              label="Product Cost (COGS)"
              value={form.productCost}
              onChange={(v) => updateField("productCost", v)}
            />
            <NumberField
              id="sc"
              label="Shipping & Fulfillment"
              value={form.shippingCost}
              onChange={(v) => updateField("shippingCost", v)}
            />
            <NumberField
              id="fee"
              label="Payment Fee (%)"
              value={form.paymentFeePct}
              step="0.1"
              max={100}
              onChange={(v) => updateField("paymentFeePct", v)}
              hint={`= ${formatCurrency(result.paymentFee, currency)}`}
            />
            <NumberField
              id="ref"
              label="Refund Allowance (%)"
              value={form.refundAllowancePct}
              step="0.5"
              max={100}
              onChange={(v) => updateField("refundAllowancePct", v)}
              hint={`= ${formatCurrency(result.refundAllowance, currency)}`}
            />
            <NumberField
              id="ac"
              label="Advertising Cost / Order"
              value={form.advertisingCost}
              onChange={(v) => updateField("advertisingCost", v)}
            />
            <NumberField
              id="oc"
              label="Other Costs / Order"
              value={form.otherCosts}
              onChange={(v) => updateField("otherCosts", v)}
            />
          </div>

          {/* Interactive CPA Slider */}
          <div className="rounded-xl bg-[var(--color-muted)]/70 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Quick CPA Stress Test</span>
              <span className="font-mono-num">{formatCurrency(form.advertisingCost, currency)} / order</span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(50, Math.round(form.sellingPrice))}
              step="0.5"
              value={form.advertisingCost}
              onChange={(e) => updateField("advertisingCost", e.target.value)}
              aria-label="Advertising Cost per order slider"
              className="w-full accent-[var(--color-primary)] cursor-pointer"
            />
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[var(--color-on-accent)] hover:opacity-90 cursor-pointer"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              {editingId ? "Update Scenario" : "Save Scenario"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => handleSave(true)}
                className="rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
              >
                Save as New
              </button>
            )}
          </div>
        </section>

        {/* Right: Live Economics, Chart, Sensitivity & Saved Scenarios */}
        <section className="lg:col-span-7 space-y-6">
          {/* Primary Profit Banner */}
          <div className="rounded-2xl bg-[var(--color-primary)] text-[var(--color-on-primary)] p-6 shadow-md space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider opacity-75">Net Profit Per Order</p>
                <p
                  className={`text-4xl font-extrabold font-mono-num mt-1 ${
                    result.profitPerOrder >= 0 ? "text-[var(--color-accent)]" : "text-red-300"
                  }`}
                >
                  {formatCurrency(result.profitPerOrder, currency, { showSign: true })}
                </p>
              </div>
              <div className="text-right space-y-1">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    result.status === "profitable"
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                      : result.status === "unprofitable"
                        ? "bg-[var(--color-destructive)] text-white"
                        : "bg-amber-400 text-slate-950"
                  }`}
                >
                  {result.status === "profitable" ? (
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {result.status === "profitable"
                    ? "Profitable"
                    : result.status === "unprofitable"
                      ? "Unprofitable"
                      : result.status === "breakeven"
                        ? "Break-Even"
                        : "Enter Selling Price"}
                </span>
                <p className="text-xs opacity-80">
                  Profit Margin:{" "}
                  <span className="font-mono-num font-bold">
                    {formatPercent(result.profitMarginPct)}
                  </span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15">
              <div>
                <p className="text-[11px] opacity-75">Revenue / Order</p>
                <p className="text-base font-bold font-mono-num">
                  {formatCurrency(result.revenuePerOrder, currency)}
                </p>
              </div>
              <div>
                <p className="text-[11px] opacity-75">Total Costs / Order</p>
                <p className="text-base font-bold font-mono-num">
                  {formatCurrency(result.totalCostsPerOrder, currency)}
                </p>
              </div>
              <div>
                <p className="text-[11px] opacity-75">Break-Even Ad Spend</p>
                <p className="text-base font-bold font-mono-num">
                  {formatCurrency(result.breakEvenAdSpend, currency)}
                </p>
              </div>
              <div>
                <p className="text-[11px] opacity-75">Break-Even ROAS</p>
                <p className="text-base font-bold font-mono-num">
                  {result.breakEvenRoas !== null ? formatRoas(result.breakEvenRoas) : "N/A"}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-black/20 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span>
                Estimated Monthly Profit ({form.orderVolume.toLocaleString()} orders):
              </span>
              <span className="text-base font-extrabold font-mono-num text-[var(--color-accent)]">
                {formatCurrency(result.estimatedMonthlyProfit, currency, { showSign: true })}
              </span>
            </div>
          </div>

          {result.breakEvenAdSpend <= 0 && form.sellingPrice > 0 && (
            <div className="rounded-xl border border-[var(--color-destructive)]/40 bg-[var(--color-destructive)]/10 p-4 flex items-start gap-3 text-xs">
              <AlertTriangle className="h-4 w-4 text-[var(--color-destructive)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-[var(--color-destructive)]">
                  Non-ad costs exceed selling price
                </p>
                <p className="text-[var(--color-muted-foreground)] mt-0.5">
                  Break-even ad spend is {formatCurrency(result.breakEvenAdSpend, currency)}. Raise
                  selling price or reduce product/shipping costs before running ads.
                </p>
              </div>
            </div>
          )}

          {/* Unit Cost Breakdown Chart */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold">Per-Order Cost &amp; Profit Breakdown</h2>
              <span className="text-xs text-[var(--color-muted-foreground)] font-mono-num">
                Non-Ad Costs: {formatCurrency(result.nonAdCosts, currency)}
              </span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={breakdownData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
                  <Tooltip
                    formatter={(v: number) => formatCurrency(v, currency)}
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      borderColor: "var(--color-border)",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {breakdownData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Price vs CPA Sensitivity Matrix */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <h2 className="text-sm font-bold">Price &amp; Ad Budget Sensitivity</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-muted-foreground)]">
                    <th className="py-2 text-left font-semibold">CPA \ Price</th>
                    {[-5, 0, 5].map((d) => (
                      <th key={d} className="py-2 text-right font-semibold font-mono-num">
                        {formatCurrency(Math.max(0, form.sellingPrice + d), currency)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sensitivityRows.map((row) => (
                    <tr key={row.adSpend} className="border-b border-[var(--color-border)]/60">
                      <td className="py-2.5 font-mono-num font-semibold">
                        {formatCurrency(row.adSpend, currency)}
                      </td>
                      {row.cells.map((cell, idx) => (
                        <td
                          key={idx}
                          className={`py-2.5 text-right font-mono-num font-semibold ${
                            cell.profit >= 0
                              ? "text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                              : "text-[var(--color-destructive)]"
                          }`}
                        >
                          {formatCurrency(cell.profit, currency, { showSign: true })}{" "}
                          <span className="text-[10px] opacity-75">
                            ({formatPercent(cell.margin, 0)})
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Accounting Estimate Disclaimer */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-muted)]/60 p-3.5 flex items-start gap-2.5 text-xs text-[var(--color-muted-foreground)]">
            <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Estimate Notice:</strong> Calculator results reflect estimated unit economics,
              not actual accounting profit. Taxes, recovered return inventory, chargebacks, and fixed
              operating overhead may affect final net profit.
            </p>
          </div>

          {/* Saved Scenarios List */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold">Saved Scenarios ({scenarios.length})</h2>
              <span className="text-xs text-[var(--color-muted-foreground)]">
                Persisted locally in browser
              </span>
            </div>

            {scenarios.length === 0 ? (
              <p className="text-xs text-[var(--color-muted-foreground)] py-4 text-center">
                No saved scenarios yet. Enter your product numbers and click &ldquo;Save Scenario&rdquo;.
              </p>
            ) : (
              <div className="space-y-2.5">
                {scenarios.map((s) => {
                  const r = calculateUnitEconomics(s);
                  return (
                    <div
                      key={s.id}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{s.name}</p>
                        <p className="text-xs text-[var(--color-muted-foreground)] font-mono-num">
                          Price {formatCurrency(s.sellingPrice, s.currency)} · Profit{" "}
                          <span
                            className={
                              r.profitPerOrder >= 0
                                ? "text-[var(--color-primary)] dark:text-[var(--color-accent)] font-semibold"
                                : "text-[var(--color-destructive)] font-semibold"
                            }
                          >
                            {formatCurrency(r.profitPerOrder, s.currency, { showSign: true })}
                          </span>{" "}
                          ({formatPercent(r.profitMarginPct)}) · BE ROAS {formatRoas(r.breakEvenRoas)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => loadScenario(s)}
                          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
                        >
                          Load
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDelete(s)}
                          className="p-2 rounded-lg text-[var(--color-muted-foreground)] hover:text-[var(--color-destructive)] hover:bg-[var(--color-destructive)]/10 cursor-pointer"
                          aria-label={`Delete ${s.name}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Confirmation Modal */}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold">Delete Scenario?</h3>
            <p className="text-sm text-[var(--color-muted-foreground)]">
              Remove <strong>{pendingDelete.name}</strong> from your saved scenarios? This cannot be
              undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteScenario(pendingDelete.id);
                  if (editingId === pendingDelete.id) setEditingId(undefined);
                  setStatusNotice(`Deleted "${pendingDelete.name}"`);
                  setPendingDelete(null);
                }}
                className="rounded-lg bg-[var(--color-destructive)] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function NumberField({
  id,
  label,
  value,
  onChange,
  step = "0.5",
  max,
  hint,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: string) => void;
  step?: string;
  max?: number;
  hint?: string;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-semibold">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min={0}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
      />
      {hint && <p className="text-[11px] text-[var(--color-muted-foreground)] font-mono-num">{hint}</p>}
    </div>
  );
}
