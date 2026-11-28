"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Calculator,
  CreditCard,
  FileSpreadsheet,
  GitCompare,
  HelpCircle,
  LayoutDashboard,
  LineChart,
  LogOut,
  Megaphone,
  Menu,
  Moon,
  Package,
  Plug,
  Receipt,
  Settings,
  Shield,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";
import { CURRENCY_LIST } from "@/lib/currency";
import { calculateCampaignMetrics, calculateProductEconomics } from "@/lib/finance";
import { useMargin } from "@/lib/store";
import type { CurrencyCode, DateRangePreset } from "@/lib/types";

const NAV_GROUPS = [
  {
    label: "Core",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/calculator", label: "Profit Calculator", icon: Calculator },
      { href: "/analytics", label: "Analytics", icon: LineChart },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/products", label: "Products", icon: Package },
      { href: "/compare", label: "Compare", icon: GitCompare },
      { href: "/ads", label: "Ad Tracker", icon: Megaphone },
      { href: "/orders", label: "Orders", icon: ShoppingBag },
      { href: "/expenses", label: "Expenses", icon: Receipt },
      { href: "/reports", label: "Reports", icon: FileSpreadsheet },
    ],
  },
  {
    label: "Platform",
    items: [
      { href: "/integrations", label: "Integrations", icon: Plug },
      { href: "/billing", label: "Subscription", icon: CreditCard },
      { href: "/notifications", label: "Alerts", icon: Bell },
      { href: "/help", label: "Help Center", icon: HelpCircle },
      { href: "/admin", label: "Admin", icon: Shield },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

const DATE_PRESETS: Array<{ value: DateRangePreset; label: string }> = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "this_month", label: "This month" },
  { value: "last_month", label: "Last month" },
  { value: "custom", label: "Custom range" },
];

export function MarginLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-accent)] shadow-sm transition-transform group-hover:scale-105">
        <BarChart3 className="h-5 w-5" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-tight text-[var(--color-foreground)]">
            Margin
          </span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-[var(--color-muted-foreground)]">
            Profit OS
          </span>
        </span>
      )}
    </Link>
  );
}

export function AppShell({
  title,
  subtitle,
  showDateFilter = false,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  showDateFilter?: boolean;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    currency,
    setCurrency,
    datePreset,
    setDatePreset,
    customFrom,
    customTo,
    setCustomRange,
    theme,
    toggleTheme,
    stores,
    activeStoreId,
    setActiveStoreId,
    user,
    logout,
    products,
    campaigns,
    integrations,
  } = useMargin();

  const alertCount = useMemo(() => {
    let count = 0;
    for (const p of products) {
      const econ = calculateProductEconomics(p);
      if (econ.profitPerOrder < 0 || (econ.profitMarginPct !== null && econ.profitMarginPct < 15)) {
        count += 1;
      }
    }
    for (const c of campaigns) {
      const m = calculateCampaignMetrics(c);
      if (m.roas !== null && m.roas < 2.0) count += 1;
    }
    for (const i of integrations) {
      if (i.status === "error") count += 1;
    }
    return count;
  }, [products, campaigns, integrations]);

  function renderNavLinks(onClickItem?: () => void) {
    return (
      <div className="space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
              {group.label}
            </p>
            {group.items.map((item) => {
              if (item.href === "/admin" && user?.role !== "admin") return null;
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClickItem}
                  className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]"
                      : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? "text-[var(--color-accent)]" : ""}`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.href === "/notifications" && alertCount > 0 && (
                    <span className="rounded-full bg-[var(--color-destructive)] px-1.5 py-0.5 text-[10px] font-bold text-white font-mono-num">
                      {alertCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-60 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[var(--color-border)] bg-[var(--color-card)] z-30">
        <div className="flex h-16 items-center justify-between px-5 border-b border-[var(--color-border)]">
          <MarginLogo />
        </div>

        {/* Store Switcher */}
        <div className="px-4 pt-4 pb-2">
          <label
            htmlFor="store-switcher"
            className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)] mb-1.5"
          >
            Active Store
          </label>
          <select
            id="store-switcher"
            value={activeStoreId}
            onChange={(e) => setActiveStoreId(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 py-2 text-xs font-medium text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] cursor-pointer"
          >
            {stores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.platform})
              </option>
            ))}
          </select>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="Workspace navigation">
          {renderNavLinks()}
        </nav>

        <div className="border-t border-[var(--color-border)] p-4 space-y-3">
          <div className="rounded-lg bg-[var(--color-muted)] p-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>{user ? user.fullName : "Guest Mode"}</span>
              <span className="rounded-full bg-[var(--color-accent)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--color-on-accent)]">
                {user?.plan ?? "free"}
              </span>
            </div>
            <p className="mt-1 truncate text-[11px] text-[var(--color-muted-foreground)]">
              {user ? user.email : "Local browser storage"}
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <Link
              href="/onboarding"
              className="text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] font-medium"
            >
              + New Store
            </Link>
            {user ? (
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1 text-[var(--color-muted-foreground)] hover:text-[var(--color-destructive)] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign out
              </button>
            ) : (
              <Link
                href="/login"
                className="font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent)]"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[var(--color-card)] border-r border-[var(--color-border)] flex flex-col z-10">
            <div className="flex h-16 items-center justify-between px-4 border-b border-[var(--color-border)]">
              <MarginLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg hover:bg-[var(--color-muted)] cursor-pointer"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3">{renderNavLinks(() => setMobileOpen(false))}</nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-card)]/90 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-[var(--color-muted)] cursor-pointer"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold truncate">{title}</h1>
                {subtitle && (
                  <p className="hidden sm:block text-xs text-[var(--color-muted-foreground)] truncate">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {showDateFilter && (
                <select
                  aria-label="Date range filter"
                  value={datePreset}
                  onChange={(e) => setDatePreset(e.target.value as DateRangePreset)}
                  className="hidden md:block rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] cursor-pointer"
                >
                  {DATE_PRESETS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              )}

              <select
                aria-label="Display currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 py-1.5 text-xs font-semibold font-mono-num focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] cursor-pointer"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol})
                  </option>
                ))}
              </select>

              <Link
                href="/notifications"
                className="relative p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] hover:bg-[var(--color-muted)] transition-colors"
                aria-label="Profit alerts & notifications"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                {alertCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full bg-[var(--color-destructive)] px-1 text-[10px] font-bold text-white flex items-center justify-center font-mono-num">
                    {alertCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] hover:bg-[var(--color-muted)] transition-colors cursor-pointer"
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Sun className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                )}
              </button>

              {actions}
            </div>
          </div>

          {showDateFilter && datePreset === "custom" && (
            <div className="border-t border-[var(--color-border)] px-4 sm:px-6 lg:px-8 py-2 bg-[var(--color-muted)]/50 flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold">Custom range:</span>
              <input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomRange(e.target.value, customTo)}
                className="rounded border border-[var(--color-border)] bg-[var(--color-card)] px-2 py-1"
              />
              <span>to</span>
              <input
                type="date"
                value={customTo}
                onChange={(e) => setCustomRange(customFrom, e.target.value)}
                className="rounded border border-[var(--color-border)] bg-[var(--color-card)] px-2 py-1"
              />
            </div>
          )}
        </header>

        <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
