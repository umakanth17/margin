"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MarginLogo } from "@/components/AppShell";
import { useMargin } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = useMargin();
  const [email, setEmail] = useState("alex@marginstore.io");
  const [password, setPassword] = useState("••••••••••••");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    loginDemo(email.trim());
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <MarginLogo />
          </div>
          <h1 className="text-2xl font-extrabold">Sign in to Margin</h1>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Access your stores, profit scenarios, and live analytics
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
            <label htmlFor="email" className="text-xs font-semibold">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
              required
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="password" className="font-semibold">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-[var(--color-primary)] dark:text-[var(--color-accent)] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-on-primary)] hover:opacity-95 cursor-pointer"
          >
            Sign In to Workspace
          </button>

          <button
            type="button"
            onClick={() => {
              loginDemo("google-user@marginstore.io", "Google Seller");
              router.push("/dashboard");
            }}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2.5 text-sm font-semibold hover:bg-[var(--color-muted)] cursor-pointer"
          >
            Continue with Google (Demo)
          </button>

          <p className="text-center text-xs text-[var(--color-muted-foreground)]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent)] hover:underline"
            >
              Create free account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
