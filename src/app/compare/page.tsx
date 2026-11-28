"use client";

import React, { useMemo, useState } from "react";
import { Award, Download } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { convertCurrency, formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import { calculateProductEconomics, calculateUnitEconomics } from "@/lib/finance";
import { useMargin } from "@/lib/store";

export default function ComparePage() {
  const { currency, products, scenarios } = useMargin();
  const [source, setSource] = useState<"products" | "scenarios">("products");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const items = useMemo(() => {
    if (source === "products") {
      return products.map((p) => {
        const r = calculateUnitEconomics({
          sellingPrice: convertCurrency(p.sellingPrice, p.currency, currency),
          productCost: convertCurrency(p.purchaseCost, p.currency, currency),
          shippingCost: convertCurrency(p.shippingCost, p.currency, currency),
          paymentFeePct: p.paymentFeePct,
          advertisingCost: convertCurrency(p.advertisingCost, p.currency, currency),
          refundAllowancePct: p.refundAllowancePct,
          otherCosts: convertCurrency(p.otherCosts, p.currency, currency),
          orderVolume: 100,
          currency,
        });
        return {
          id: p.id,
          name: p.name,
          subtitle: p.sku,
          sellingPrice: convertCurrency(p.sellingPrice, p.currency, currency),
          productCost: convertCurrency(p.purchaseCost, p.currency, currency),
          shippingCost: convertCurrency(p.shippingCost, p.currency, currency),
          advertisingCost: convertCurrency(p.advertisingCost, p.currency, currency),
          profitPerOrder: r.profitPerOrder,
          marginPct: r.profitMarginPct,
          breakEvenRoas: r.breakEvenRoas,
        };
      });
    }

    return scenarios.map((s) => {
      const r = calculateUnitEconomics({
        ...s,
        sellingPrice: convertCurrency(s.sellingPrice, s.currency, currency),
        productCost: convertCurrency(s.productCost, s.currency, currency),
        shippingCost: convertCurrency(s.shippingCost, s.currency, currency),
        advertisingCost: convertCurrency(s.advertisingCost, s.currency, currency),
        otherCosts: convertCurrency(s.otherCosts, s.currency, currency),
        currency,
      });
      return {
        id: s.id,
        name: s.name,
        subtitle: `${s.orderVolume} orders/mo`,
        sellingPrice: convertCurrency(s.sellingPrice, s.currency, currency),
        productCost: convertCurrency(s.productCost, s.currency, currency),
        shippingCost: convertCurrency(s.shippingCost, s.currency, currency),
        advertisingCost: convertCurrency(s.advertisingCost, s.currency, currency),
        profitPerOrder: r.profitPerOrder,
        marginPct: r.profitMarginPct,
        breakEvenRoas: r.breakEvenRoas,
      };
    });
  }, [source, products, scenarios, currency]);

  const activeItems = useMemo(() => {
    const chosen = items.filter((i) => selectedIds.includes(i.id));
    return chosen.length >= 2 ? chosen : items.slice(0, 4);
  }, [items, selectedIds]);

  const bestProfitId = useMemo(() => {
    if (activeItems.length === 0) return null;
    return activeItems.reduce((best, cur) =>
      cur.profitPerOrder > best.profitPerOrder ? cur : best
    ).id;
  }, [activeItems]);

  function toggleSelection(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  }

  function exportComparison() {
    const headers = [
      "Name",
      "Currency",
      "Selling Price",
      "Product Cost",
      "Shipping Cost",
      "Ad Cost",
      "Profit / Order",
      "Profit Margin %",
      "Break-Even ROAS",
    ];
    const rows = activeItems.map((i) => [
      i.name,
      currency,
      i.sellingPrice.toFixed(2),
      i.productCost.toFixed(2),
      i.shippingCost.toFixed(2),
      i.advertisingCost.toFixed(2),
      i.profitPerOrder.toFixed(2),
      i.marginPct !== null ? i.marginPct.toFixed(2) : "N/A",
      i.breakEvenRoas !== null ? i.breakEvenRoas.toFixed(2) : "N/A",
    ]);
    downloadCsv(`margin-comparison-${source}.csv`, buildCsv(headers, rows));
  }

  return (
    <AppShell
      title="Product & Scenario Comparison"
      subtitle="Compare margins, ad costs, and break-even ROAS side-by-side before scaling"
      actions={
        <button
          type="button"
          onClick={exportComparison}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Export CSV
        </button>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setSource("products");
                setSelectedIds([]);
              }}
              className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                source === "products" ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Products ({products.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setSource("scenarios");
                setSelectedIds([]);
              }}
              className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                source === "scenarios" ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Saved Scenarios ({scenarios.length})
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {items.map((item) => {
              const selected = activeItems.some((a) => a.id === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleSelection(item.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border cursor-pointer transition-colors ${
                    selected
                      ? "bg-[var(--color-primary)] text-[var(--color-on-primary)] border-[var(--color-primary)]"
                      : "bg-[var(--color-card)] border-[var(--color-border)] text-[var(--color-muted-foreground)]"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/60">
                  <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
                    Metric
                  </th>
                  {activeItems.map((item) => (
                    <th key={item.id} className="p-4 text-left min-w-[180px]">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold">{item.name}</span>
                        {item.id === bestProfitId && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-on-accent)]">
                            <Award className="h-3 w-3" aria-hidden="true" />
                            Best
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-normal text-[var(--color-muted-foreground)]">
                        {item.subtitle}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {[
                  {
                    label: "Selling Price",
                    render: (i: (typeof activeItems)[number]) => formatCurrency(i.sellingPrice, currency),
                  },
                  {
                    label: "Product Cost",
                    render: (i: (typeof activeItems)[number]) => formatCurrency(i.productCost, currency),
                  },
                  {
                    label: "Shipping Cost",
                    render: (i: (typeof activeItems)[number]) => formatCurrency(i.shippingCost, currency),
                  },
                  {
                    label: "Advertising Cost",
                    render: (i: (typeof activeItems)[number]) => formatCurrency(i.advertisingCost, currency),
                  },
                  {
                    label: "Profit per Order",
                    bold: true,
                    render: (i: (typeof activeItems)[number]) => (
                      <span
                        className={
                          i.profitPerOrder >= 0
                            ? "text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                            : "text-[var(--color-destructive)]"
                        }
                      >
                        {formatCurrency(i.profitPerOrder, currency, { showSign: true })}
                      </span>
                    ),
                  },
                  {
                    label: "Profit Margin",
                    render: (i: (typeof activeItems)[number]) => formatPercent(i.marginPct),
                  },
                  {
                    label: "Break-Even ROAS",
                    render: (i: (typeof activeItems)[number]) => formatRoas(i.breakEvenRoas),
                  },
                ].map((row) => (
                  <tr key={row.label}>
                    <td className="p-4 text-xs font-semibold text-[var(--color-muted-foreground)]">
                      {row.label}
                    </td>
                    {activeItems.map((item) => (
                      <td
                        key={item.id}
                        className={`p-4 font-mono-num ${row.bold ? "font-extrabold text-base" : "font-medium"}`}
                      >
                        {row.render(item)}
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
