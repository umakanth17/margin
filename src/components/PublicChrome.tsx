"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, BarChart3, Moon, Sun } from "lucide-react";
import { MarginLogo } from "@/components/AppShell";
import { useMargin } from "@/lib/store";

const PUBLIC_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
];

export function PublicHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useMargin();

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-card)]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <MarginLogo />
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[var(--color-muted-foreground)]">
          {PUBLIC_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors hover:text-[var(--color-foreground)] ${
                pathname === item.href
                  ? "text-[var(--color-primary)] dark:text-[var(--color-accent)] font-semibold"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-muted)] transition-colors cursor-pointer"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
            )}
          </button>
          <Link
            href="/login"
            className="hidden sm:inline-flex px-3.5 py-2 text-sm font-semibold rounded-lg hover:bg-[var(--color-muted)] transition-colors"
          >
            Login
          </Link>
          <Link
            href="/calculator"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-bold text-[var(--color-on-accent)] shadow-sm hover:opacity-90 transition-opacity"
          >
            Start Free
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-card)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs text-[var(--color-muted-foreground)]">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-foreground)]">
            <BarChart3 className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
            <span>Margin</span>
          </div>
          <p className="leading-relaxed">
            Margin — Every Cost. Every Sale. Every Profit. All in One Place.
          </p>
          <p className="text-[11px]">
            Estimates do not constitute professional accounting, tax, or legal advice.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[var(--color-foreground)]">Product</p>
          <div className="flex flex-col gap-1.5">
            <Link href="/features" className="hover:text-[var(--color-foreground)]">Features</Link>
            <Link href="/how-it-works" className="hover:text-[var(--color-foreground)]">How It Works</Link>
            <Link href="/pricing" className="hover:text-[var(--color-foreground)]">Pricing</Link>
            <Link href="/calculator" className="hover:text-[var(--color-foreground)]">Profit Calculator</Link>
            <Link href="/dashboard" className="hover:text-[var(--color-foreground)]">Live Dashboard</Link>
          </div>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[var(--color-foreground)]">Company</p>
          <div className="flex flex-col gap-1.5">
            <Link href="/about" className="hover:text-[var(--color-foreground)]">About Us</Link>
            <Link href="/contact" className="hover:text-[var(--color-foreground)]">Contact</Link>
            <Link href="/help" className="hover:text-[var(--color-foreground)]">Help Center</Link>
          </div>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[var(--color-foreground)]">Account &amp; Legal</p>
          <div className="flex flex-col gap-1.5">
            <Link href="/login" className="hover:text-[var(--color-foreground)]">Login</Link>
            <Link href="/register" className="hover:text-[var(--color-foreground)]">Register</Link>
            <Link href="/privacy" className="hover:text-[var(--color-foreground)]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--color-foreground)]">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
