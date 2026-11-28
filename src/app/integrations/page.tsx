"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Plug, RefreshCw, ShieldCheck, Unplug, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useMargin } from "@/lib/store";
import type { IntegrationItem } from "@/lib/types";

export default function IntegrationsPage() {
  const {
    integrations,
    syncLogs,
    connectIntegration,
    syncIntegration,
    toggleAutoSync,
    disconnectIntegration,
  } = useMargin();

  const [connecting, setConnecting] = useState<IntegrationItem | null>(null);
  const [accountLabel, setAccountLabel] = useState("");

  function handleOauthConfirm(e: React.FormEvent) {
    e.preventDefault();
    if (!connecting) return;
    connectIntegration(connecting.provider, accountLabel.trim());
    setConnecting(null);
    setAccountLabel("");
  }

  return (
    <AppShell
      title="Platform Integrations"
      subtitle="Connect Shopify, WooCommerce, Meta, TikTok, Google Ads, Stripe, and PayPal with scoped OAuth"
    >
      <div className="space-y-8">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 flex items-start gap-3 text-xs text-[var(--color-muted-foreground)]">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
          <p>
            <strong>OAuth &amp; Permission Scoping:</strong> Margin only imports records you
            explicitly authorize. Live OAuth tokens are encrypted server-side in production and
            follow platform API policies and regional rules.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {integrations.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
                      {item.category}
                    </span>
                    <h2 className="text-lg font-bold">{item.name}</h2>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                      item.status === "connected"
                        ? "bg-[var(--color-accent)]/25 text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                        : item.status === "error"
                          ? "bg-[var(--color-destructive)]/15 text-[var(--color-destructive)]"
                          : "bg-[var(--color-muted)] text-[var(--color-muted-foreground)]"
                    }`}
                  >
                    {item.status === "connected" && <CheckCircle2 className="h-3 w-3" />}
                    {item.status === "error" && <AlertCircle className="h-3 w-3" />}
                    {item.status}
                  </span>
                </div>

                <p className="text-xs text-[var(--color-muted-foreground)] leading-relaxed">
                  {item.description}
                </p>

                {item.accountLabel && item.status !== "disconnected" && (
                  <p className="text-xs font-mono-num bg-[var(--color-muted)]/60 rounded-lg px-2.5 py-1.5 truncate">
                    {item.accountLabel}
                  </p>
                )}

                {item.lastError && (
                  <p className="text-xs text-[var(--color-destructive)] bg-[var(--color-destructive)]/10 rounded-lg p-2.5">
                    {item.lastError}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {item.permissions.map((perm) => (
                    <span
                      key={perm}
                      className="rounded border border-[var(--color-border)] px-2 py-0.5 text-[10px] font-mono-num text-[var(--color-muted-foreground)]"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[var(--color-border)]">
                {item.status !== "disconnected" ? (
                  <>
                    <div className="flex items-center justify-between text-xs">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.autoSync}
                          onChange={() => toggleAutoSync(item.provider)}
                        />
                        <span>Auto-sync</span>
                      </label>
                      <span className="text-[11px] text-[var(--color-muted-foreground)] font-mono-num">
                        {item.lastSyncedAt ?? "Never"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => syncIntegration(item.provider)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--color-primary)] px-3 py-2 text-xs font-bold text-[var(--color-on-primary)] cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Sync Now
                      </button>
                      <button
                        type="button"
                        onClick={() => disconnectIntegration(item.provider)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs font-semibold hover:text-[var(--color-destructive)] cursor-pointer"
                      >
                        <Unplug className="h-3.5 w-3.5" />
                        Disconnect
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setConnecting(item);
                      setAccountLabel("");
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-2 text-xs font-bold text-[var(--color-on-accent)] cursor-pointer"
                  >
                    <Plug className="h-3.5 w-3.5" />
                    Connect {item.name}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Synchronization History */}
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-3">
          <h2 className="text-sm font-bold">Data Synchronization History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-muted-foreground)]">
                  <th className="py-2 text-left">Timestamp</th>
                  <th className="py-2 text-left">Provider</th>
                  <th className="py-2 text-left">Status</th>
                  <th className="py-2 text-right">Records</th>
                  <th className="py-2 text-left pl-4">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {syncLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 font-mono-num">{log.timestamp}</td>
                    <td className="py-2.5 font-semibold uppercase">{log.provider}</td>
                    <td className="py-2.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          log.status === "success"
                            ? "bg-[var(--color-accent)]/25 text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                            : "bg-[var(--color-destructive)]/15 text-[var(--color-destructive)]"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-mono-num">{log.recordsSynced}</td>
                    <td className="py-2.5 pl-4 text-[var(--color-muted-foreground)]">{log.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* OAuth Authorization Modal */}
      {connecting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleOauthConfirm}
            className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Authorize {connecting.name}</h2>
              <button type="button" onClick={() => setConnecting(null)} className="p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-[var(--color-muted-foreground)]">
              Grant read-only scopes:{" "}
              <span className="font-mono-num">{connecting.permissions.join(", ")}</span>
            </p>
            <label className="block space-y-1 text-xs">
              <span className="font-semibold">Store / Account Identifier</span>
              <input
                required
                placeholder={`e.g., my-store.${connecting.provider}.com`}
                value={accountLabel}
                onChange={(e) => setAccountLabel(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConnecting(null)}
                className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-xs font-bold text-[var(--color-on-accent)] cursor-pointer"
              >
                Approve &amp; Connect
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
