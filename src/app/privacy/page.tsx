import Link from "next/link";
import { MarginLogo } from "@/components/AppShell";

export default function PrivacyPage() {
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
        <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
        <p className="text-sm text-[var(--color-muted-foreground)]">
          Last updated: November 27, 2026
        </p>
        <section className="space-y-3 text-sm leading-relaxed">
          <h2 className="text-lg font-bold">1. Data You Store in Margin</h2>
          <p>
            In local/MVP mode, Margin stores your calculator scenarios, products, orders,
            campaigns, and preferences strictly in your browser&apos;s localStorage. When connected
            to your cloud workspace, data is scoped to your authenticated user ID and store via
            PostgreSQL Row Level Security.
          </p>
          <h2 className="text-lg font-bold">2. International Privacy &amp; Data Portability</h2>
          <p>
            Margin supports GDPR and applicable Indian data protection principles, including full
            CSV data export and account/local-data deletion controls under Settings.
          </p>
        </section>
      </main>
    </div>
  );
}
