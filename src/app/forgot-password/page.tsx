"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MarginLogo } from "@/components/AppShell";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <MarginLogo />
          </div>
          <h1 className="text-2xl font-extrabold">Reset your password</h1>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm space-y-4">
          {sent ? (
            <div className="space-y-3 text-sm">
              <p className="rounded-lg bg-[var(--color-accent)]/20 p-3 font-medium">
                If an account exists for <span className="font-mono-num">{email}</span>, a reset
                link has been queued (connect Supabase Auth in production to deliver live emails).
              </p>
              <Link
                href="/login"
                className="block text-center font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent)] hover:underline"
              >
                Return to Sign in
              </Link>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label htmlFor="reset-email" className="text-xs font-semibold">
                  Account email
                </label>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-on-primary)] cursor-pointer"
              >
                Send Reset Link
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
