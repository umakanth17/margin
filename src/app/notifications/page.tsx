"use client";

import React, { useMemo } from "react";
import { AlertTriangle, Bell } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { convertCurrency, formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import { calculateCampaignMetrics, calculateProductEconomics } from "@/lib/finance";
import { useMargin } from "@/lib/store";

export default function NotificationsPage() {
  const { currency, products, campaigns, integrations, notifPrefs, updateNotifPrefs } = useMargin();

  const liveAlerts = useMemo(() => {
    const items: Array<{ type: string; severity: "danger" | "warn" | "info"; title: string; detail: string }> = [];

    for (const p of products) {
      const econ = calculateProductEconomics(p);
      if (notifPrefs.enableNegativeProfitAlert && econ.profitPerOrder < 0) {
        items.push({
          type: "Negative Profit Alert",
          severity: "danger",
          title: p.name,
          detail: `Net loss of ${formatCurrency(convertCurrency(Math.abs(econ.profitPerOrder), p.currency, currency), currency)} per order.`,
        });
      } else if (
        notifPrefs.enableLowMarginAlert &&
        econ.profitMarginPct !== null &&
        econ.profitMarginPct < notifPrefs.lowMarginThresholdPct
      ) {
        items.push({
          type: "Low Profit Margin Alert",
          severity: "warn",
          title: p.name,
          detail: `Margin ${formatPercent(econ.profitMarginPct)} is below your ${notifPrefs.lowMarginThresholdPct}% threshold.`,
        });
      }
    }

    for (const c of campaigns) {
      const m = calculateCampaignMetrics(c);
      if (notifPrefs.enableBeRoasWarning && m.roas !== null && m.roas < 2.0) {
        items.push({
          type: "Break-Even ROAS Warning",
          severity: "warn",
          title: c.name,
          detail: `Campaign ROAS is ${formatRoas(m.roas)} — verify against product break-even ROAS.`,
        });
      }
    }

    for (const i of integrations) {
      if (notifPrefs.enableSyncFailureAlert && i.status === "error") {
        items.push({
          type: "Integration Sync Failure",
          severity: "danger",
          title: i.name,
          detail: i.lastError ?? "Sync requires reconnection.",
        });
      }
    }

    return items;
  }, [products, campaigns, integrations, notifPrefs, currency]);

  return (
    <AppShell
      title="Notifications & Profit Alerts"
      subtitle="Monitor margin warnings, ROAS alerts, integration failures, and customize alert preferences"
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-3">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <Bell className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
            Active Alerts ({liveAlerts.length})
          </h2>
          {liveAlerts.length === 0 ? (
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-sm text-[var(--color-muted-foreground)]">
              No active margin or sync alerts for your configured thresholds.
            </div>
          ) : (
            liveAlerts.map((a, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border p-4 flex items-start gap-3 text-xs ${
                  a.severity === "danger"
                    ? "border-[var(--color-destructive)]/40 bg-[var(--color-destructive)]/10"
                    : "border-amber-500/40 bg-amber-500/10"
                }`}
              >
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[var(--color-destructive)]" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider opacity-75">{a.type}</p>
                  <p className="text-sm font-bold mt-0.5">{a.title}</p>
                  <p className="text-[var(--color-muted-foreground)] mt-0.5">{a.detail}</p>
                </div>
              </div>
            ))
          )}
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-4">
          <h2 className="text-sm font-bold">Alert Preferences</h2>
          <label className="block space-y-1 text-xs">
            <span className="font-semibold">Low Margin Threshold (%)</span>
            <input
              type="number"
              min={1}
              max={90}
              value={notifPrefs.lowMarginThresholdPct}
              onChange={(e) =>
                updateNotifPrefs({ lowMarginThresholdPct: Number(e.target.value) || 15 })
              }
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
            />
          </label>
          <div className="space-y-2.5 text-xs">
            {[
              { key: "enableLowMarginAlert", label: "Low profit margin alert" },
              { key: "enableNegativeProfitAlert", label: "Negative profit alert" },
              { key: "enableHighAdCostAlert", label: "High advertising cost alert" },
              { key: "enableBeRoasWarning", label: "Break-even ROAS warning" },
              { key: "enableRenewalReminder", label: "Subscription renewal reminder" },
              { key: "enablePaymentFailureAlert", label: "Payment failure notification" },
              { key: "enableSyncFailureAlert", label: "Integration synchronization failure" },
              { key: "enableMonthlySummary", label: "Monthly performance summary" },
            ].map((item) => {
              const k = item.key as keyof typeof notifPrefs;
              return (
                <label key={item.key} className="flex items-center justify-between py-1 cursor-pointer">
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(notifPrefs[k])}
                    onChange={(e) => updateNotifPrefs({ [k]: e.target.checked })}
                  />
                </label>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
