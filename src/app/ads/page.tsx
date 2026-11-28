"use client";

import React, { useMemo, useState } from "react";
import { Download, Plus, Trash2, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { buildCsv, downloadCsv } from "@/lib/csv";
import { convertCurrency, formatCurrency, formatPercent, formatRoas } from "@/lib/currency";
import { calculateCampaignMetrics } from "@/lib/finance";
import { useMargin } from "@/lib/store";
import type { AdPlatform, CampaignStatus } from "@/lib/types";

export default function AdsPage() {
  const { currency, campaigns, upsertCampaign, deleteCampaign } = useMargin();
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    platform: "meta" as AdPlatform,
    startDate: new Date().toISOString().slice(0, 10),
    totalSpend: 500,
    impressions: 25000,
    clicks: 650,
    conversions: 30,
    revenueGenerated: 1800,
    status: "active" as CampaignStatus,
  });

  const filtered = useMemo(
    () =>
      campaigns.filter(
        (c) => platformFilter === "all" || c.platform === platformFilter
      ),
    [campaigns, platformFilter]
  );

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    upsertCampaign({ ...form, currency });
    setModalOpen(false);
    setForm({ ...form, name: "" });
  }

  function exportAds() {
    const headers = [
      "Campaign",
      "Platform",
      "Status",
      "Spend",
      "Revenue",
      "ROAS",
      "CPA",
      "CPC",
      "CTR %",
      "CVR %",
    ];
    const rows = filtered.map((c) => {
      const m = calculateCampaignMetrics(c);
      return [
        c.name,
        c.platform,
        c.status,
        convertCurrency(c.totalSpend, c.currency, currency).toFixed(2),
        convertCurrency(c.revenueGenerated, c.currency, currency).toFixed(2),
        m.roas !== null ? m.roas.toFixed(2) : "N/A",
        m.cpa !== null ? convertCurrency(m.cpa, c.currency, currency).toFixed(2) : "N/A",
        m.cpc !== null ? convertCurrency(m.cpc, c.currency, currency).toFixed(2) : "N/A",
        m.ctrPct !== null ? m.ctrPct.toFixed(2) : "N/A",
        m.cvrPct !== null ? m.cvrPct.toFixed(2) : "N/A",
      ];
    });
    downloadCsv("margin-ad-campaigns.csv", buildCsv(headers, rows));
  }

  return (
    <AppShell
      title="Advertising Tracker"
      subtitle="Monitor Meta, TikTok, Google, and manual campaigns with live ROAS, CPA, CPC, CTR, and CVR"
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportAds}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-1.5 text-xs font-bold text-[var(--color-on-accent)] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Campaign
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {["all", "meta", "tiktok", "google", "manual"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPlatformFilter(p)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                platformFilter === p
                  ? "bg-[var(--color-primary)] text-[var(--color-on-primary)] border-[var(--color-primary)]"
                  : "bg-[var(--color-card)] border-[var(--color-border)] text-[var(--color-muted-foreground)]"
              }`}
            >
              {p === "all" ? "All Platforms" : p.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/60 text-xs text-[var(--color-muted-foreground)]">
                  <th className="p-3.5 text-left font-semibold">Campaign</th>
                  <th className="p-3.5 text-right font-semibold">Spend</th>
                  <th className="p-3.5 text-right font-semibold">Revenue</th>
                  <th className="p-3.5 text-right font-semibold">ROAS</th>
                  <th className="p-3.5 text-right font-semibold">CPA</th>
                  <th className="p-3.5 text-right font-semibold">CPC</th>
                  <th className="p-3.5 text-right font-semibold">CTR</th>
                  <th className="p-3.5 text-right font-semibold">CVR</th>
                  <th className="p-3.5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {filtered.map((c) => {
                  const m = calculateCampaignMetrics(c);
                  return (
                    <tr key={c.id}>
                      <td className="p-3.5">
                        <p className="font-bold">{c.name}</p>
                        <p className="text-xs text-[var(--color-muted-foreground)] uppercase">
                          {c.platform} · {c.status}
                        </p>
                      </td>
                      <td className="p-3.5 text-right font-mono-num">
                        {formatCurrency(convertCurrency(c.totalSpend, c.currency, currency), currency)}
                      </td>
                      <td className="p-3.5 text-right font-mono-num">
                        {formatCurrency(convertCurrency(c.revenueGenerated, c.currency, currency), currency)}
                      </td>
                      <td
                        className={`p-3.5 text-right font-mono-num font-bold ${
                          (m.roas ?? 0) >= 2.5
                            ? "text-[var(--color-primary)] dark:text-[var(--color-accent)]"
                            : "text-[var(--color-warning)]"
                        }`}
                      >
                        {formatRoas(m.roas)}
                      </td>
                      <td className="p-3.5 text-right font-mono-num">
                        {m.cpa !== null
                          ? formatCurrency(convertCurrency(m.cpa, c.currency, currency), currency)
                          : "N/A"}
                      </td>
                      <td className="p-3.5 text-right font-mono-num">
                        {m.cpc !== null
                          ? formatCurrency(convertCurrency(m.cpc, c.currency, currency), currency)
                          : "N/A"}
                      </td>
                      <td className="p-3.5 text-right font-mono-num">{formatPercent(m.ctrPct)}</td>
                      <td className="p-3.5 text-right font-mono-num">{formatPercent(m.cvrPct)}</td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => deleteCampaign(c.id)}
                          className="p-1.5 rounded-lg text-[var(--color-destructive)] hover:bg-[var(--color-destructive)]/10 cursor-pointer"
                          aria-label={`Delete ${c.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Add Ad Campaign</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">Campaign Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Platform</span>
                <select
                  value={form.platform}
                  onChange={(e) => setForm({ ...form, platform: e.target.value as AdPlatform })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
                >
                  <option value="meta">Meta Ads</option>
                  <option value="tiktok">TikTok Ads</option>
                  <option value="google">Google Ads</option>
                  <option value="manual">Manual</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Spend ({currency})</span>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.totalSpend}
                  onChange={(e) => setForm({ ...form, totalSpend: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Revenue Generated</span>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.revenueGenerated}
                  onChange={(e) => setForm({ ...form, revenueGenerated: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Impressions</span>
                <input
                  type="number"
                  min={0}
                  value={form.impressions}
                  onChange={(e) => setForm({ ...form, impressions: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Clicks</span>
                <input
                  type="number"
                  min={0}
                  value={form.clicks}
                  onChange={(e) => setForm({ ...form, clicks: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Conversions</span>
                <input
                  type="number"
                  min={0}
                  value={form.conversions}
                  onChange={(e) => setForm({ ...form, conversions: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm font-mono-num"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-xs font-bold text-[var(--color-on-accent)] cursor-pointer"
              >
                Save Campaign
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
