"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MarginLogo } from "@/components/AppShell";
import { useMargin } from "@/lib/store";

export default function RegisterPage() {
  const router = useRouter();
  const { registerUser } = useMargin();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!accepted) {
      setError("Please accept the Terms and Privacy Policy.");
      return;
    }
    registerUser(fullName.trim(), email.trim());
    router.push("/verify-email");
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <MarginLogo />
          </div>
          <h1 className="text-2xl font-extrabold">Create your Margin account</h1>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Start tracking true product margins in under two minutes
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm space-y-4"
        >
          {error && (
            <p className="rounded-lg bg-[var(--color-destructive)]/10 px-3 py-2 text-xs font-medium text-[var(--color-destructive)]">
              {error}
            </p>
          )}
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="text-xs font-semibold">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="reg-email" className="text-xs font-semibold">
              Email address
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@store.com"
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="reg-pass" className="text-xs font-semibold">
                Password
              </label>
              <input
                id="reg-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="reg-confirm" className="text-xs font-semibold">
                Confirm password
              </label>
              <input
                id="reg-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
                required
              />
            </div>
          </div>

          <label className="flex items-start gap-2 text-xs text-[var(--color-muted-foreground)] cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-0.5 rounded border-[var(--color-border)]"
            />
            <span>
              I accept the{" "}
              <Link href="/terms" className="underline">
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--color-accent)] px-4 py-3 text-sm font-bold text-[var(--color-on-accent)] hover:opacity-90 cursor-pointer"
          >
            Continue to Store Setup
          </button>

          <p className="text-center text-xs text-[var(--color-muted-foreground)]">
            Already registered?{" "}
            <Link
              href="/login"
              className="font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent)] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
