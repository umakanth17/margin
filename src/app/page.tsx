"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  FileSpreadsheet,
  Globe2,
  Layers,
  Megaphone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/PublicChrome";
import { formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import { calculateUnitEconomics } from "@/lib/finance";
import { useMargin } from "@/lib/store";

const WHOP_PRODUCT_URL = "https://whop.com/vista-5675/margin-profit-os/";

const FEATURES = [
  {
    icon: Calculator,
    title: "Real-Time Profit Calculator",
    desc: "Factor in COGS, shipping, payment gateway fees, ad spend, refund allowances, and overhead with zero division-by-zero surprises.",
  },
  {
    icon: Layers,
    title: "Scenario Save & Compare",
    desc: "Save unlimited pricing, supplier, and CPA test cases and compare unit margins and break-even ROAS side-by-side.",
  },
  {
    icon: Globe2,
    title: "Multi-Currency Precision",
    desc: "Switch between USD, EUR, GBP, INR, CAD, and AUD with consistent locale formatting and tabular numbers.",
  },
  {
    icon: Megaphone,
    title: "Ad & ROAS Intelligence",
    desc: "Track Meta, TikTok, and Google campaigns with live ROAS, CPA, CPC, CTR, and conversion rate breakdowns.",
  },
  {
    icon: FileSpreadsheet,
    title: "Orders, Expenses & P&L",
    desc: "Manage order statuses, refunds, and operating subscriptions without ever double-counting order-level costs.",
  },
  {
    icon: ShieldCheck,
    title: "Export-Ready Reports",
    desc: "Download clean CSV and printable P&L summaries for team reviews, supplier negotiations, and accounting handoffs.",
  },
];

const FAQS = [
  {
    q: "How is estimated profit different from actual accounting profit?",
    a: "Margin clearly separates live unit-economic scenario estimates from realized order accounting. Taxes, recovered return inventory, chargebacks, and fixed overhead can shift final accounting profit.",
  },
  {
    q: "Can I use the Profit Calculator without creating an account?",
    a: "Yes. You can calculate unit economics, save named scenarios in your browser, compare products, and export CSV reports immediately for free.",
  },
  {
    q: "How does Break-Even ROAS work?",
    a: "Break-Even ROAS equals Selling Price divided by Break-Even Ad Spend (Selling Price minus non-ad costs). If your non-ad costs exceed your selling price, Margin safely flags it instead of showing broken math.",
  },
  {
    q: "Which currencies are supported?",
    a: "Margin supports USD, EUR, GBP, INR, CAD, and AUD out of the box with locale-aware formatting across the calculator, dashboard, and reports.",
  },
];

export default function LandingPage() {
  const { currency } = useMargin();
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Interactive hero preview state
  const [previewPrice, setPreviewPrice] = useState(54.99);
  const [previewCost, setPreviewCost] = useState(14.0);
  const [previewShipping, setPreviewShipping] = useState(5.5);
  const [previewAd, setPreviewAd] = useState(12.0);

  const previewResult = useMemo(
    () =>
      calculateUnitEconomics({
        sellingPrice: previewPrice,
        productCost: previewCost,
        shippingCost: previewShipping,
        paymentFeePct: 2.9,
        advertisingCost: previewAd,
        refundAllowancePct: 3.0,
        otherCosts: 1.0,
        orderVolume: 300,
        currency,
      }),
    [previewPrice, previewCost, previewShipping, previewAd, currency]
  );

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <PublicHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 py-1.5 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-primary)] dark:text-[var(--color-accent)]" aria-hidden="true" />
              <span>International E-Commerce Profit Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08]">
              Know Your Real Dropshipping Profit.
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-muted-foreground)] max-w-xl leading-relaxed">
              Track every cost, calculate product profitability, and make smarter business
              decisions with one powerful platform.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3.5 text-sm font-bold text-[var(--color-on-primary)] shadow-md hover:opacity-95 transition-opacity"
              >
                Start Free
                <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-6 py-3.5 text-sm font-semibold hover:bg-[var(--color-muted)] transition-colors"
              >
                Explore Features
              </a>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent)] hover:underline"
              >
                Open Demo Dashboard →
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--color-border)]">
              <div>
                <p className="text-2xl font-extrabold font-mono-num">6+</p>
                <p className="text-xs text-[var(--color-muted-foreground)]">Global currencies</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold font-mono-num">10</p>
                <p className="text-xs text-[var(--color-muted-foreground)]">Live dashboard KPIs</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold font-mono-num">0</p>
                <p className="text-xs text-[var(--color-muted-foreground)]">Spreadsheet formulas needed</p>
              </div>
            </div>
          </div>

          {/* Interactive Live Calculator Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-lg space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
                    Interactive Unit Economics Preview
                  </span>
                  <h2 className="text-lg font-bold mt-0.5">Magnetic Halo Desk Lamp</h2>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    previewResult.status === "profitable"
                      ? "bg-[var(--color-accent)]/20 text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                      : "bg-[var(--color-destructive)]/15 text-[var(--color-destructive)]"
                  }`}
                >
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  {previewResult.status === "profitable" ? "Profitable" : "Check Margins"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-medium text-[var(--color-muted-foreground)]">Selling Price</span>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={previewPrice}
                    onChange={(e) => setPreviewPrice(Number(e.target.value) || 0)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 font-mono-num font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-medium text-[var(--color-muted-foreground)]">Product Cost</span>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={previewCost}
                    onChange={(e) => setPreviewCost(Number(e.target.value) || 0)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 font-mono-num font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-medium text-[var(--color-muted-foreground)]">Shipping Cost</span>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={previewShipping}
                    onChange={(e) => setPreviewShipping(Number(e.target.value) || 0)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 font-mono-num font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-medium text-[var(--color-muted-foreground)]">Ad Cost / Order</span>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={previewAd}
                    onChange={(e) => setPreviewAd(Number(e.target.value) || 0)}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 font-mono-num font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl bg-[var(--color-primary)] p-4 text-[var(--color-on-primary)]">
                <div>
                  <p className="text-[11px] opacity-75">Profit / Order</p>
                  <p className="text-lg font-bold font-mono-num text-[var(--color-accent)]">
                    {formatCurrency(previewResult.profitPerOrder, currency, { showSign: true })}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] opacity-75">Net Margin</p>
                  <p className="text-lg font-bold font-mono-num">
                    {formatPercent(previewResult.profitMarginPct)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] opacity-75">Break-Even ROAS</p>
                  <p className="text-lg font-bold font-mono-num">
                    {formatRoas(previewResult.breakEvenRoas)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] opacity-75">Est. Monthly (300)</p>
                  <p className="text-lg font-bold font-mono-num">
                    {formatCurrency(previewResult.estimatedMonthlyProfit, currency, { compact: true })}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[var(--color-muted-foreground)]">
                <span>Includes 2.9% payment fee + 3.0% refund buffer</span>
                <Link
                  href="/calculator"
                  className="font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent)] hover:underline"
                >
                  Open full calculator →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-destructive)]">
              The Problem
            </span>
            <h2 className="text-2xl font-bold">Revenue dashboards hide silent margin leaks</h2>
            <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
              Store checkouts show gross sales—while supplier invoices, fulfillment fees, Meta/TikTok
              ad spend, gateway commissions, and refund losses sit across five disconnected tabs.
              Manual spreadsheets break as soon as you test new creatives or switch currencies.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--color-primary)]/30 bg-[var(--color-primary)] text-[var(--color-on-primary)] p-7 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
              The Margin Solution
            </span>
            <h2 className="text-2xl font-bold">Every Cost. Every Sale. Every Profit.</h2>
            <p className="text-sm opacity-85 leading-relaxed">
              Model unit economics before spending a dollar on ads, track product-level margins and
              break-even ROAS, monitor campaigns alongside order-level P&amp;L, and export
              audit-ready reports in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-[var(--color-border)]">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
            Platform Modules
          </span>
          <h2 className="text-3xl font-extrabold mt-2">
            Built for dropshippers, brands, and media buyers
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-3 hover:border-[var(--color-primary)]/50 transition-colors"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-muted)] text-[var(--color-primary)] dark:text-[var(--color-accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How Margin Works */}
      <section id="how-it-works" className="border-t border-[var(--color-border)] bg-[var(--color-card)]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
              How Margin Works
            </span>
            <h2 className="text-3xl font-extrabold mt-2">From product idea to net profit clarity in 3 steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Model Your Unit Economics",
                body: "Enter selling price, supplier cost, shipping, payment fee %, refund allowance, and target CPA in the Profit Calculator.",
              },
              {
                step: "02",
                title: "Save & Compare Winning SKUs",
                body: "Save named product scenarios, compare margins and break-even ROAS side-by-side, and spot unprofitable losers early.",
              },
              {
                step: "03",
                title: "Track Live Orders, Ads & Overhead",
                body: "Monitor store orders, Meta/TikTok/Google campaigns, and software/packaging overhead without double-counting costs.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-3"
              >
                <span className="font-mono-num text-sm font-bold text-[var(--color-primary)] dark:text-[var(--color-accent)]">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-[var(--color-border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
              Simple Freemium Pricing
            </span>
            <h2 className="text-3xl font-extrabold mt-2">Start free, upgrade as your stores scale</h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                !annual ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                annual ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Free",
              price: "$0",
              period: "forever",
              desc: "Essential profit calculation and scenario validation for new stores.",
              features: ["Profit calculator", "3 saved products", "Basic metrics", "CSV export"],
              cta: "Start Free",
              href: WHOP_PRODUCT_URL,
              featured: false,
            },
            {
              name: "Starter",
              price: annual ? "$7" : "$9",
              period: "/ month",
              desc: "Full operational suite for growing dropshippers and active media buyers.",
              features: [
                "Unlimited products & scenarios",
                "Side-by-side product comparison",
                "Ad campaign ROAS tracker",
                "Order & expense management",
              ],
              cta: "Launch Starter Workspace",
              href: WHOP_PRODUCT_URL,
              featured: true,
            },
            {
              name: "Pro",
              price: annual ? "$15" : "$19",
              period: "/ month",
              desc: "Multi-store analytics, platform integrations, and automated reporting.",
              features: [
                "Everything in Starter",
                "Shopify, WooCommerce & Ad sync",
                "Multi-store agency views",
                "Automated P&L reports",
              ],
              cta: "Get Started with Pro",
              href: WHOP_PRODUCT_URL,
              featured: false,
            },
          ].map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-7 flex flex-col justify-between space-y-6 ${
                tier.featured
                  ? "border-2 border-[var(--color-accent)] bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-lg"
                  : "border border-[var(--color-border)] bg-[var(--color-card)]"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{tier.name}</h3>
                  {tier.featured && (
                    <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-on-accent)]">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold font-mono-num">{tier.price}</span>
                  <span className="text-xs opacity-75">{tier.period}</span>
                </div>
                <p className={`text-sm ${tier.featured ? "opacity-85" : "text-[var(--color-muted-foreground)]"}`}>
                  {tier.desc}
                </p>
                <ul className="space-y-2.5 pt-2 text-sm">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          tier.featured
                            ? "text-[var(--color-accent)]"
                            : "text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={tier.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition-opacity hover:opacity-90 ${
                  tier.featured
                    ? "bg-[var(--color-accent)] text-[var(--color-on-accent)]"
                    : "bg-[var(--color-muted)] text-[var(--color-foreground)]"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 border-t border-[var(--color-border)]">
        <h2 className="text-3xl font-extrabold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-sm sm:text-base cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[var(--color-muted-foreground)] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-[var(--color-primary)] text-[var(--color-on-primary)] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Ready to replace guesswork with real profit clarity?
            </h2>
            <p className="text-sm opacity-85">
              Start with our instant Profit Calculator or jump straight into the interactive Margin dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/calculator"
              className="rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-on-accent)] hover:opacity-90"
            >
              Launch Calculator
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold hover:bg-white/10"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
