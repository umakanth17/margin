"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Database, Download, RotateCcw, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useMargin } from "@/lib/store";

export default function SettingsPage() {
  const {
    user,
    stores,
    activeStoreId,
    scenarios,
    products,
    orders,
    expenses,
    campaigns,
    resetDemoData,
    logout,
  } = useMargin();
  const [notice, setNotice] = useState<string | null>(null);
  const activeStore = stores.find((s) => s.id === activeStoreId) ?? stores[0];

  function exportAllAccountData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      user,
      stores,
      scenarios,
      products,
      orders,
      expenses,
      campaigns,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `margin-data-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setNotice("Exported complete workspace JSON archive (GDPR data portability).");
  }

  function clearLocalAccount() {
    window.localStorage.removeItem("margin.workspace.v2");
    window.localStorage.removeItem("margin.workspace.v1");
    logout();
    setNotice("Cleared local account session and stored workspace data.");
  }

  return (
    <AppShell
      title="Settings & Compliance"
      subtitle="Store defaults, GDPR data export, account deletion, and cloud schema status"
    >
      <div className="grid lg:grid-cols-2 gap-6 max-w-5xl">
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-4">
          <h2 className="text-base font-bold">Active Store Profile</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-[var(--color-border)]">
              <span className="text-[var(--color-muted-foreground)]">Store Name</span>
              <span className="font-semibold">{activeStore?.name}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--color-border)]">
              <span className="text-[var(--color-muted-foreground)]">Platform</span>
              <span className="font-semibold uppercase">{activeStore?.platform}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--color-border)]">
              <span className="text-[var(--color-muted-foreground)]">Current Plan</span>
              <Link
                href="/billing"
                className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-xs font-bold uppercase text-[var(--color-on-accent)]"
              >
                {user?.plan ?? "free"}
              </Link>
            </div>
          </div>
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              href="/onboarding"
              className="rounded-xl border border-[var(--color-border)] px-4 py-2 text-xs font-semibold hover:bg-[var(--color-muted)]"
            >
              Add Another Store
            </Link>
            <Link
              href="/billing"
              className="rounded-xl bg-[var(--color-primary)] px-4 py-2 text-xs font-bold text-[var(--color-on-primary)]"
            >
              Manage Subscription
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
            <h2 className="text-base font-bold">Data Portability &amp; Privacy Controls</h2>
          </div>
          <p className="text-xs text-[var(--color-muted-foreground)] leading-relaxed">
            Persisting to browser <code className="font-mono-num">localStorage</code>{" "}
            (<code className="font-mono-num">margin.workspace.v2</code>). Production PostgreSQL + RLS
            DDL is ready at <code className="font-mono-num">supabase/schema.sql</code>.
          </p>
          {notice && (
            <p className="rounded-lg bg-[var(--color-accent)]/20 px-3 py-2 text-xs font-semibold">
              {notice}
            </p>
          )}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={exportAllAccountData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-4 py-2 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export All Data (JSON)
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setNotice("Demo workspace data restored to clean defaults.");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-4 py-2 text-xs font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Demo Data
            </button>
            <button
              type="button"
              onClick={clearLocalAccount}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-destructive)]/40 text-[var(--color-destructive)] px-4 py-2 text-xs font-semibold hover:bg-[var(--color-destructive)]/10 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Local Data &amp; Sign Out
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
