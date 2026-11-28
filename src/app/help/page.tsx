"use client";

import React, { useState } from "react";
import { BookOpen, CheckCircle2, LifeBuoy } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useMargin } from "@/lib/store";

const GUIDES = [
  {
    title: "Getting Started Guide",
    body: "Set your default store currency, run your first product unit-economics calculation, and save scenarios for side-by-side comparison.",
  },
  {
    title: "Profit Calculator Tutorial",
    body: "Enter Selling Price, Product Cost, Shipping, Payment Fee %, Refund Allowance %, and CPA. Watch Break-Even ROAS update live without division-by-zero errors.",
  },
  {
    title: "Product Management Tutorial",
    body: "Organize SKUs by status (Testing, Profitable, Unprofitable), assign suppliers, and compare unit margins before scaling campaigns.",
  },
  {
    title: "Advertising Metrics Guide",
    body: "ROAS = Revenue / Ad Spend, CPA = Ad Spend / Conversions, CPC = Ad Spend / Clicks, CTR = (Clicks / Impressions) × 100.",
  },
  {
    title: "Integration Setup Instructions",
    body: "Visit Integrations, approve read-only OAuth scopes for Shopify, WooCommerce, Meta, TikTok, or Google Ads, and toggle automatic sync.",
  },
];

export default function HelpPage() {
  const { user, submitTicket } = useMargin();
  const [type, setType] = useState<"support" | "bug" | "feedback">("support");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitTicket({
      type,
      subject: subject.trim(),
      message: message.trim(),
      email: user?.email ?? "seller@marginstore.io",
    });
    setSent(true);
    setSubject("");
    setMessage("");
  }

  return (
    <AppShell
      title="Help Center & Support"
      subtitle="Tutorials, metric guides, FAQs, and direct support, bug report, and feedback forms"
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
            Documentation &amp; Tutorials
          </h2>
          {GUIDES.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 space-y-1.5"
            >
              <h3 className="text-sm font-bold">{g.title}</h3>
              <p className="text-xs text-[var(--color-muted-foreground)] leading-relaxed">{g.body}</p>
            </div>
          ))}
        </section>

        <section className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-4"
          >
            <h2 className="text-sm font-bold flex items-center gap-2">
              <LifeBuoy className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
              Contact Support / Report Bug / Feedback
            </h2>
            {sent && (
              <div className="rounded-xl bg-[var(--color-accent)]/20 p-3 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
                Submission logged! View status in Admin Support Queue.
              </div>
            )}
            <label className="block space-y-1 text-xs">
              <span className="font-semibold">Submission Type</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as typeof type)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
              >
                <option value="support">Contact Support</option>
                <option value="bug">Bug Report</option>
                <option value="feedback">Product Feedback</option>
              </select>
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-semibold">Subject</span>
              <input
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-semibold">Details</span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[var(--color-on-accent)] cursor-pointer"
            >
              Submit Request
            </button>
          </form>
        </section>
      </div>
    </AppShell>
  );
}
