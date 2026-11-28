"use client";

import React from "react";
import { ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { formatCurrency } from "@/lib/currency";
import { useMargin } from "@/lib/store";

export default function AdminPage() {
  const {
    user,
    adminUsers,
    featureFlags,
    tickets,
    integrations,
    auditLogs,
    toggleAdminUserStatus,
    toggleFeatureFlag,
    resolveTicket,
  } = useMargin();

  if (user?.role !== "admin") {
    return (
      <AppShell title="Admin Dashboard" subtitle="Role-based platform administration">
        <div className="rounded-2xl border border-[var(--color-destructive)]/40 bg-[var(--color-destructive)]/10 p-6 flex items-center gap-3 text-sm">
          <ShieldAlert className="h-5 w-5 text-[var(--color-destructive)]" />
          <p>Access denied. Administrator role required.</p>
        </div>
      </AppShell>
    );
  }

  const paidSubscribers = adminUsers.filter((u) => u.plan !== "free").length;
  const mrr = adminUsers.reduce(
    (sum, u) => sum + (u.plan === "pro" ? 19 : u.plan === "starter" ? 9 : 0),
    0
  );
  const integrationErrors = integrations.filter((i) => i.status === "error").length;

  return (
    <AppShell
      title="Admin Dashboard"
      subtitle="Platform KPIs, user accounts, feature flags, integration health, support queue, and audit logs"
    >
      <div className="space-y-6">
        {/* Admin KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
            <p className="text-xs text-[var(--color-muted-foreground)]">Registered Users</p>
            <p className="text-2xl font-extrabold font-mono-num mt-1">{adminUsers.length}</p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
            <p className="text-xs text-[var(--color-muted-foreground)]">Paid Subscribers</p>
            <p className="text-2xl font-extrabold font-mono-num mt-1">{paidSubscribers}</p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
            <p className="text-xs text-[var(--color-muted-foreground)]">Monthly Sub Revenue</p>
            <p className="text-2xl font-extrabold font-mono-num mt-1 text-[var(--color-primary)] dark:text-[var(--color-accent)]">
              {formatCurrency(mrr, "USD")}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
            <p className="text-xs text-[var(--color-muted-foreground)]">Integration Errors</p>
            <p className="text-2xl font-extrabold font-mono-num mt-1 text-[var(--color-destructive)]">
              {integrationErrors}
            </p>
          </div>
        </div>

        {/* User Accounts & Feature Flags */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <h2 className="text-sm font-bold">User Accounts &amp; Subscriptions</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-muted-foreground)]">
                    <th className="py-2 text-left">User</th>
                    <th className="py-2 text-left">Plan</th>
                    <th className="py-2 text-left">Stores</th>
                    <th className="py-2 text-left">Status</th>
                    <th className="py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {adminUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="py-2.5">
                        <p className="font-bold">{u.name}</p>
                        <p className="text-[var(--color-muted-foreground)]">{u.email}</p>
                      </td>
                      <td className="py-2.5 uppercase font-semibold">{u.plan}</td>
                      <td className="py-2.5 font-mono-num">{u.storesCount}</td>
                      <td className="py-2.5 uppercase font-semibold">{u.status}</td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => toggleAdminUserStatus(u.id)}
                          className="rounded border border-[var(--color-border)] px-2.5 py-1 text-[11px] font-semibold cursor-pointer hover:bg-[var(--color-muted)]"
                        >
                          {u.status === "active" ? "Suspend" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <h2 className="text-sm font-bold">Feature Access Flags</h2>
            <div className="space-y-2.5">
              {featureFlags.map((flag) => (
                <label
                  key={flag.key}
                  className="flex items-center justify-between rounded-xl bg-[var(--color-background)] p-3 text-xs cursor-pointer"
                >
                  <div>
                    <p className="font-semibold">{flag.label}</p>
                    <p className="text-[10px] uppercase text-[var(--color-muted-foreground)]">
                      Min tier: {flag.minPlan}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={flag.enabled}
                    onChange={() => toggleFeatureFlag(flag.key)}
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Support Queue & Audit Logs */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <h2 className="text-sm font-bold">Support &amp; Bug Requests ({tickets.length})</h2>
            <div className="space-y-2.5">
              {tickets.map((t) => (
                <div key={t.id} className="rounded-xl bg-[var(--color-background)] p-3 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">{t.subject}</span>
                    <span className="uppercase font-semibold text-[10px] rounded-full bg-[var(--color-muted)] px-2 py-0.5">
                      {t.status}
                    </span>
                  </div>
                  <p className="text-[var(--color-muted-foreground)]">{t.message}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-[var(--color-muted-foreground)]">{t.email}</span>
                    {t.status !== "resolved" && (
                      <button
                        type="button"
                        onClick={() => resolveTicket(t.id)}
                        className="font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent)] hover:underline cursor-pointer"
                      >
                        Mark Resolved
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
            <h2 className="text-sm font-bold">Administrative Audit Log</h2>
            <div className="space-y-2">
              {auditLogs.map((log) => (
                <div key={log.id} className="rounded-xl bg-[var(--color-background)] p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num font-bold">{log.action}</span>
                    <span className="font-mono-num text-[10px] text-[var(--color-muted-foreground)]">
                      {log.timestamp}
                    </span>
                  </div>
                  <p className="text-[var(--color-muted-foreground)] mt-0.5">
                    {log.actor} → {log.target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
