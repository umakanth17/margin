import Link from "next/link";
import {
  BarChart3,
  Calculator,
  FileSpreadsheet,
  GitCompare,
  Globe2,
  Megaphone,
  Package,
  Plug,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/PublicChrome";

const MODULES = [
  { icon: Calculator, title: "Profit Calculator", desc: "Real-time unit economics, payment & refund allowances, break-even ad spend, break-even ROAS, and monthly profit projections." },
  { icon: BarChart3, title: "Centralized Dashboard", desc: "10 core KPIs, 6 interactive financial & ad charts, profit alerts, and 7 date-range filters." },
  { icon: Package, title: "Product Manager", desc: "Track COGS, suppliers, SKUs, statuses (Testing, Profitable, Unprofitable), and historical cost changes." },
  { icon: GitCompare, title: "Product Comparison", desc: "Side-by-side matrix comparing selling prices, shipping, ad costs, margins, and break-even ROAS." },
  { icon: Megaphone, title: "Advertising Tracker", desc: "Meta, TikTok, Google, and manual campaign tracking with ROAS, CPA, CPC, CTR, and CVR." },
  { icon: ShoppingBag, title: "Order Management", desc: "Manage order statuses, partial/full refunds, and per-order net profitability." },
  { icon: Receipt, title: "Expense Management", desc: "Categorized software, store, packaging, and payroll tracking with double-counting protection." },
  { icon: FileSpreadsheet, title: "Reports & Exports", desc: "Download P&L, product, ad, order, and expense reports in CSV, Excel, and printable PDF." },
  { icon: Plug, title: "Platform Integrations", desc: "Connect Shopify, WooCommerce, Meta Ads, TikTok Ads, Google Ads, Stripe, and PayPal." },
  { icon: Globe2, title: "International Multi-Currency", desc: "Built for global sellers with USD, EUR, GBP, INR, CAD, AUD formatting and regional compliance." },
  { icon: ShieldCheck, title: "Role-Based Security", desc: "Owner/store scoped access control, audit logs, and server-side plan enforcement." },
  { icon: Sparkles, title: "Smart Alerts", desc: "Automatic warnings for negative profit, low margins, and break-even ROAS breaches." },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
            Full Platform Capabilities
          </span>
          <h1 className="text-4xl font-extrabold">Every module you need to protect dropshipping margins</h1>
          <p className="text-base text-[var(--color-muted-foreground)]">
            Replace fragile spreadsheets with an integrated profit operating system designed for
            solo dropshippers, scaling brands, and performance agencies.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.title}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-3"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-muted)] text-[var(--color-primary)] dark:text-[var(--color-accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold">{m.title}</h2>
                <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">{m.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[var(--color-primary)] text-[var(--color-on-primary)] p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Test your product margins in 30 seconds</h2>
            <p className="text-sm opacity-85 mt-1">No signup required to run the interactive Profit Calculator.</p>
          </div>
          <Link
            href="/calculator"
            className="rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-on-accent)]"
          >
            Open Profit Calculator
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
