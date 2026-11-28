import Link from "next/link";
import { PublicFooter, PublicHeader } from "@/components/PublicChrome";

const STEPS = [
  {
    num: "01",
    title: "Calculate True Unit Economics",
    body: "Enter Selling Price, Product Cost, Shipping, Payment Fee %, Refund Allowance %, Other Costs, and Ad Spend. Margin instantly computes net profit, margin %, break-even ad spend, and break-even ROAS.",
    cta: { label: "Try Calculator", href: "/calculator" },
  },
  {
    num: "02",
    title: "Save & Compare Product Scenarios",
    body: "Save named pricing and supplier test scenarios, compare 2–4 products side-by-side, and spot unprofitable SKUs before committing ad budget.",
    cta: { label: "Compare Products", href: "/compare" },
  },
  {
    num: "03",
    title: "Track Live Orders, Campaigns & Overhead",
    body: "Log store orders, track Meta/TikTok/Google ROAS and CPA, and manage software/packaging expenses without double-counting order-allocated costs.",
    cta: { label: "Explore Dashboard", href: "/dashboard" },
  },
  {
    num: "04",
    title: "Export Reports & Scale Internationally",
    body: "Switch currencies across USD, EUR, GBP, INR, CAD, and AUD and download P&L, order, ad, and product reports for team reviews or bookkeeping.",
    cta: { label: "View Reports", href: "/reports" },
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
            Workflow
          </span>
          <h1 className="text-4xl font-extrabold">How Margin turns scattered store costs into clear profit</h1>
          <p className="text-base text-[var(--color-muted-foreground)] max-w-2xl">
            Start with instant local calculations on day one, then grow into multi-store analytics
            and automated platform integrations.
          </p>
        </div>

        <div className="space-y-5">
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <span className="font-mono-num text-xs font-bold text-[var(--color-primary)] dark:text-[var(--color-accent)]">
                  STEP {s.num}
                </span>
                <h2 className="text-xl font-bold">{s.title}</h2>
                <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">{s.body}</p>
              </div>
              <Link
                href={s.cta.href}
                className="shrink-0 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-xs font-bold text-[var(--color-on-primary)] hover:opacity-90"
              >
                {s.cta.label} →
              </Link>
            </div>
          ))}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
