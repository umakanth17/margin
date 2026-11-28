import type { CurrencyCode } from "./types";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  rateFromUSD: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", label: "US Dollar (USD)", locale: "en-US", rateFromUSD: 1 },
  EUR: { code: "EUR", symbol: "€", label: "Euro (EUR)", locale: "de-DE", rateFromUSD: 0.92 },
  GBP: { code: "GBP", symbol: "£", label: "British Pound (GBP)", locale: "en-GB", rateFromUSD: 0.79 },
  INR: { code: "INR", symbol: "₹", label: "Indian Rupee (INR)", locale: "en-IN", rateFromUSD: 84.5 },
  CAD: { code: "CAD", symbol: "C$", label: "Canadian Dollar (CAD)", locale: "en-CA", rateFromUSD: 1.39 },
  AUD: { code: "AUD", symbol: "A$", label: "Australian Dollar (AUD)", locale: "en-AU", rateFromUSD: 1.53 },
};

export const CURRENCY_LIST: CurrencyConfig[] = Object.values(CURRENCIES);

export function formatCurrency(
  amount: number | null | undefined,
  currency: CurrencyCode = "USD",
  options?: { compact?: boolean; showSign?: boolean }
): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return "—";
  }

  const cfg = CURRENCIES[currency] ?? CURRENCIES.USD;
  const abs = Math.abs(amount);
  const formatted = new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency: cfg.code,
    notation: options?.compact && abs >= 10000 ? "compact" : "standard",
    minimumFractionDigits: options?.compact && abs >= 10000 ? 1 : 2,
    maximumFractionDigits: 2,
  }).format(abs);

  if (amount < 0) return `-${formatted}`;
  if (options?.showSign && amount > 0) return `+${formatted}`;
  return formatted;
}

export function formatPercent(value: number | null | undefined, decimals = 1): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "N/A";
  }
  return `${value.toFixed(decimals)}%`;
}

export function formatRoas(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "N/A";
  }
  return `${value.toFixed(2)}x`;
}

export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode
): number {
  if (from === to) return amount;
  const fromRate = CURRENCIES[from]?.rateFromUSD ?? 1;
  const toRate = CURRENCIES[to]?.rateFromUSD ?? 1;
  const inUsd = amount / fromRate;
  return inUsd * toRate;
}
