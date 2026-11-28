"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MarginLogo } from "@/components/AppShell";
import { CURRENCY_LIST } from "@/lib/currency";
import { useMargin } from "@/lib/store";
import type { CurrencyCode, StoreProfile } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const { completeOnboarding } = useMargin();
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState<StoreProfile["platform"]>("shopify");
  const [country, setCountry] = useState("United States");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [experienceLevel, setExperienceLevel] =
    useState<StoreProfile["experienceLevel"]>("beginner");
  const [monthlyOrderEstimate, setMonthlyOrderEstimate] = useState("150");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    completeOnboarding({
      name: name.trim() || "My Dropship Store",
      platform,
      country: country.trim() || "United States",
      currency,
      experienceLevel,
      monthlyOrderEstimate: monthlyOrderEstimate ? Number(monthlyOrderEstimate) : undefined,
    });
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <MarginLogo />
          </div>
          <h1 className="text-2xl font-extrabold">Configure your store</h1>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Set your default currency and store profile. Optional fields can be updated anytime.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm space-y-4"
        >
          <div className="space-y-1.5">
            <label htmlFor="store-name" className="text-xs font-semibold">
              Business / Store Name
            </label>
            <input
              id="store-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., PeakHome Goods"
              required
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="platform" className="text-xs font-semibold">
                E-commerce Platform
              </label>
              <select
                id="platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as StoreProfile["platform"])}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm cursor-pointer"
              >
                <option value="shopify">Shopify</option>
                <option value="woocommerce">WooCommerce</option>
                <option value="custom">Custom Storefront</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="country" className="text-xs font-semibold">
                Primary Operating Country
              </label>
              <input
                id="country"
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="default-currency" className="text-xs font-semibold">
                Default Currency
              </label>
              <select
                id="default-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm font-mono-num cursor-pointer"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="exp-level" className="text-xs font-semibold">
                Experience Level
              </label>
              <select
                id="exp-level"
                value={experienceLevel}
                onChange={(e) =>
                  setExperienceLevel(e.target.value as StoreProfile["experienceLevel"])
                }
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm cursor-pointer"
              >
                <option value="beginner">Beginner Dropshipper</option>
                <option value="intermediate">Experienced Seller</option>
                <option value="advanced">Scaling E-Commerce Brand</option>
                <option value="agency">Digital Marketing Agency</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="order-est" className="text-xs font-semibold">
              Monthly Order Estimate (Optional)
            </label>
            <input
              id="order-est"
              type="number"
              min={0}
              value={monthlyOrderEstimate}
              onChange={(e) => setMonthlyOrderEstimate(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm font-mono-num"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="px-4 py-2.5 text-xs font-semibold text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] cursor-pointer"
            >
              Skip for now
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-on-accent)] hover:opacity-90 cursor-pointer"
            >
              Complete Setup &amp; Open Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
