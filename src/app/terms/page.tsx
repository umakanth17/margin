import Link from "next/link";
import { MarginLogo } from "@/components/AppShell";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="mx-auto max-w-4xl px-4 h-16 flex items-center justify-between">
          <MarginLogo />
          <Link href="/" className="text-sm font-semibold hover:underline">
            ← Back to Home
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-12 space-y-6">
        <h1 className="text-3xl font-extrabold">Terms &amp; Conditions</h1>
        <p className="text-sm text-[var(--color-muted-foreground)]">
          Last updated: November 27, 2026
        </p>
        <section className="space-y-3 text-sm leading-relaxed">
          <h2 className="text-lg font-bold">1. Financial Estimate Disclaimer</h2>
          <p>
            Margin provides unit economics, break-even ROAS, and business analytics estimates for
            operational decision-making. Margin does not provide professional accounting, tax, or
            legal advice. Actual accounting profit may vary due to taxes, chargebacks, inventory
            recovery, and fixed overhead.
          </p>
          <h2 className="text-lg font-bold">2. Subscription Terms</h2>
          <p>
            Paid plans (Starter and Pro) bill monthly or annually and can be upgraded, downgraded, or
            cancelled from Settings.
          </p>
        </section>
      </main>
    </div>
  );
}
