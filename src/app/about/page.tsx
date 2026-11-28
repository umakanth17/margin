import Link from "next/link";
import { PublicFooter, PublicHeader } from "@/components/PublicChrome";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
            About Margin
          </span>
          <h1 className="text-4xl font-extrabold">Built to eliminate spreadsheet blindness in e-commerce</h1>
          <p className="text-base text-[var(--color-muted-foreground)] leading-relaxed">
            Margin is an international dropshipping and e-commerce profit-tracking SaaS built for
            operators who want instant clarity across product costs, shipping, ad spend, gateway
            fees, refunds, and operating overhead.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-2">
            <h2 className="text-lg font-bold">Our Mission</h2>
            <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
              Give beginner dropshippers, scaling Shopify/WooCommerce brands, and digital agencies
              the financial precision once reserved for enterprise finance teams.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 space-y-2">
            <h2 className="text-lg font-bold">Accounting Honesty</h2>
            <p className="text-sm text-[var(--color-muted-foreground)] leading-relaxed">
              We explicitly distinguish live unit-economic scenario estimates from realized order
              accounting and enforce double-counting protection across all overhead expenses.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/calculator"
            className="rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-on-accent)]"
          >
            Try the Profit Calculator
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-6 py-3 text-sm font-semibold"
          >
            Contact Our Team
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
