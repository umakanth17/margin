"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Download } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { formatCurrency } from "@/lib/currency";
import { useMargin } from "@/lib/store";
import type { BillingCycle, PlanTier } from "@/lib/types";

const WHOP_PRODUCT_URL = "https://whop.com/vista-5675/margin-profit-os/";

const PLANS: Array<{
  tier: PlanTier;
  name: string;
  monthly: number;
  desc: string;
  features: string[];
}> = [
  {
    tier: "free",
    name: "Free",
    monthly: 0,
    desc: "Basic profit calculator, 3 saved products, basic metrics, CSV export.",
    features: ["Profit Calculator", "Up to 3 saved products", "Basic metrics", "CSV export"],
  },
  {
    tier: "starter",
    name: "Starter",
    monthly: 9,
    desc: "Unlimited products, comparison matrix, ad tracker, Excel reports.",
    features: ["Unlimited products", "Product comparison", "Ad tracking", "Excel & PDF reports"],
  },
  {
    tier: "pro",
    name: "Pro",
    monthly: 19,
    desc: "Starter features plus OAuth platform integrations & automated reports.",
    features: ["Everything in Starter", "Platform integrations", "Advanced analytics", "Automated reports"],
  },
];

export default function BillingPage() {
  const { user, payments, products, changeSubscription } = useMargin();
  const [cycle, setCycle] = useState<BillingCycle>(user?.billingCycle ?? "monthly");
  const [notice, setNotice] = useState<string | null>(null);

  const currentPlan = user?.plan ?? "free";

  function selectPlan(tier: PlanTier) {
    changeSubscription(tier, cycle);
    setNotice(`Subscription updated to ${tier.toUpperCase()} (${cycle}).`);
  }

  function downloadInvoice(inv: string, amount: number, date: string, plan: string) {
    const csv = buildCsv(
      ["Invoice", "Plan", "Amount", "Currency", "Date", "Status"],
      [[inv, plan, amount.toFixed(2), "USD", date, "paid"]]
    );
    downloadCsv(`${inv}.csv`, csv);
  }

  return (
    <AppShell
      title="Subscription & Billing"
      subtitle="Manage your Free, Starter, or Pro plan, billing cycle, and invoice history"
    >
      <div className="space-y-8 max-w-5xl">
        {notice && (
          <div className="rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent)]/15 px-4 py-3 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
            <span>{notice}</span>
          </div>
        )}

        {/* Current Plan & Server-Side Limit Status */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-[var(--color-muted-foreground)] font-bold">
              Active Subscription
            </p>
            <h2 className="text-2xl font-extrabold uppercase">
              {currentPlan} Plan ({user?.billingCycle ?? cycle})
            </h2>
            <p className="text-xs text-[var(--color-muted-foreground)]">
              Saved Products Usage:{" "}
              <span className="font-mono-num font-bold">
                {products.length} / {currentPlan === "free" ? "3" : "Unlimited"}
              </span>{" "}
              (Enforced by workspace &amp; API plan guard)
            </p>
          </div>
          <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setCycle("monthly")}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                cycle === "monthly" ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setCycle("yearly")}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                cycle === "yearly" ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Yearly (-20%)
            </button>
          </div>
        </div>

        {/* Plan Selector */}
        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map((p) => {
            const isCurrent = currentPlan === p.tier;
            const displayPrice =
              p.monthly === 0
                ? 0
                : cycle === "yearly"
                  ? Number((p.monthly * 0.8).toFixed(2))
                  : p.monthly;
            return (
              <div
                key={p.tier}
                className={`rounded-2xl p-6 flex flex-col justify-between space-y-5 ${
                  isCurrent
                    ? "border-2 border-[var(--color-accent)] bg-[var(--color-primary)] text-[var(--color-on-primary)]"
                    : "border border-[var(--color-border)] bg-[var(--color-card)]"
                }`}
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold font-mono-num">${displayPrice}</span>
                    <span className="text-xs opacity-75">/ month</span>
                  </div>
                  <p className={`text-xs ${isCurrent ? "opacity-85" : "text-[var(--color-muted-foreground)]"}`}>
                    {p.desc}
                  </p>
                  <ul className="space-y-2 text-xs pt-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={WHOP_PRODUCT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-xs font-bold cursor-pointer transition-opacity hover:opacity-90 ${
                    isCurrent
                      ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                      : "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                  }`}
                >
                  {isCurrent ? `Manage ${p.name} on Whop` : `Get ${p.name} on Whop`}
                </a>
              </div>
            );
          })}
        </div>

        {/* Payment History & Invoices */}
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
          <h2 className="text-sm font-bold">Payment History &amp; Invoices</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-muted-foreground)]">
                  <th className="py-2 text-left">Invoice</th>
                  <th className="py-2 text-left">Date</th>
                  <th className="py-2 text-left">Plan</th>
                  <th className="py-2 text-left">Status</th>
                  <th className="py-2 text-right">Amount</th>
                  <th className="py-2 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {payments.map((pay) => (
                  <tr key={pay.id}>
                    <td className="py-2.5 font-mono-num font-bold">{pay.invoiceNumber}</td>
                    <td className="py-2.5 font-mono-num">{pay.date}</td>
                    <td className="py-2.5 uppercase font-semibold">
                      {pay.plan} ({pay.billingCycle})
                    </td>
                    <td className="py-2.5">
                      <span className="rounded-full bg-[var(--color-accent)]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--color-primary)] dark:text-[var(--color-accent)]">
                        {pay.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-mono-num font-bold">
                      {formatCurrency(pay.amount, pay.currency)}
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => downloadInvoice(pay.invoiceNumber, pay.amount, pay.date, pay.plan)}
                        className="inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
