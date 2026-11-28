"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MarginLogo } from "@/components/AppShell";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setDone(true);
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <MarginLogo />
          </div>
          <h1 className="text-2xl font-extrabold">Set a new password</h1>
        </div>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm space-y-4">
          {done ? (
            <div className="space-y-4 text-sm text-center">
              <p className="rounded-lg bg-[var(--color-accent)]/20 p-3 font-semibold">
                Your password has been updated.
              </p>
              <Link
                href="/login"
                className="inline-block rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-xs font-bold text-[var(--color-on-primary)]"
              >
                Continue to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <p className="rounded-lg bg-[var(--color-destructive)]/10 px-3 py-2 text-xs text-[var(--color-destructive)] font-semibold">
                  {error}
                </p>
              )}
              <label className="block space-y-1 text-xs">
                <span className="font-semibold">New Password</span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-semibold">Confirm New Password</span>
                <input
                  type="password"
                  required
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-on-primary)] cursor-pointer"
              >
                Update Password
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
