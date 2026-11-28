"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/PublicChrome";

const WHOP_PRODUCT_URL = "https://whop.com/vista-5675/margin-profit-os/";

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Core profit calculator and validation tools for new sellers.",
      features: ["Interactive Profit Calculator", "Up to 3 saved products", "Basic dashboard metrics", "CSV export"],
      cta: "Start Free",
      href: WHOP_PRODUCT_URL,
      featured: false,
    },
    {
      name: "Starter",
      price: annual ? "$7" : "$9",
      period: "/ month",
      desc: "Unlimited products, ad tracking, and full P&L operations.",
      features: [
        "Unlimited products & scenarios",
        "Product Comparison Matrix",
        "Advertising Tracker (Meta, TikTok, Google)",
        "Excel & Printable P&L Reports",
      ],
      cta: "Start Starter Plan",
      href: WHOP_PRODUCT_URL,
      featured: true,
    },
    {
      name: "Pro",
      price: annual ? "$15" : "$19",
      period: "/ month",
      desc: "Automated sync integrations, multi-store views, and forecasting.",
      features: [
        "Everything in Starter",
        "Shopify, WooCommerce & Ad OAuth Sync",
        "Advanced Profit Analytics & Smart Alerts",
        "Automated Weekly/Monthly Reports",
      ],
      cta: "Upgrade to Pro",
      href: WHOP_PRODUCT_URL,
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
              Transparent SaaS Pricing
            </span>
            <h1 className="text-4xl font-extrabold">Simple plans built for every stage of growth</h1>
          </div>
          <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                !annual ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                annual ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : ""
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-7 flex flex-col justify-between space-y-6 ${
                tier.featured
                  ? "border-2 border-[var(--color-accent)] bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-lg"
                  : "border border-[var(--color-border)] bg-[var(--color-card)]"
              }`}
            >
              <div className="space-y-4">
                <h2 className="text-xl font-bold">{tier.name}</h2>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold font-mono-num">{tier.price}</span>
                  <span className="text-xs opacity-75">{tier.period}</span>
                </div>
                <p className={`text-sm ${tier.featured ? "opacity-85" : "text-[var(--color-muted-foreground)]"}`}>
                  {tier.desc}
                </p>
                <ul className="space-y-2.5 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          tier.featured ? "text-[var(--color-accent)]" : "text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={tier.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-bold ${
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
      </main>
      <PublicFooter />
    </div>
  );
}
