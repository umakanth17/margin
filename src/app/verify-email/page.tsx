"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, MailCheck } from "lucide-react";
import { MarginLogo } from "@/components/AppShell";
import { useMargin } from "@/lib/store";

export default function VerifyEmailPage() {
  const { user, verifyEmail } = useMargin();

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <MarginLogo />
          </div>
          <h1 className="text-2xl font-extrabold">Verify your email</h1>
        </div>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm space-y-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-muted)] text-[var(--color-primary)] dark:text-[var(--color-accent)]">
            <MailCheck className="h-6 w-6" />
          </div>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Verification email queued for{" "}
            <strong className="text-[var(--color-foreground)]">
              {user?.email ?? "your email address"}
            </strong>
            .
          </p>
          {user?.emailVerified ? (
            <div className="rounded-xl bg-[var(--color-accent)]/20 p-3 text-xs font-semibold flex items-center justify-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
              Email verified!
            </div>
          ) : (
            <button
              type="button"
              onClick={verifyEmail}
              className="w-full rounded-xl bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[var(--color-on-accent)] cursor-pointer"
            >
              Simulate Email Verification
            </button>
          )}
          <Link
            href="/onboarding"
            className="block rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-xs font-bold text-[var(--color-on-primary)]"
          >
            Continue to Store Onboarding →
          </Link>
        </div>
      </div>
    </div>
  );
}
