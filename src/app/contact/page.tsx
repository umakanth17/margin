"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/PublicChrome";
import { useMargin } from "@/lib/store";

export default function ContactPage() {
  const { submitTicket } = useMargin();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitTicket({
      type: "support",
      email: email.trim(),
      subject: `[Contact] ${subject.trim()} (${name.trim()})`,
      message: message.trim(),
    });
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] dark:text-[var(--color-accent)]">
            Contact Us
          </span>
          <h1 className="text-4xl font-extrabold">Get in touch with the Margin team</h1>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Questions about agency plans, custom integrations, or enterprise onboarding? Send us a message.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 space-y-4"
        >
          {submitted && (
            <div className="rounded-xl bg-[var(--color-accent)]/20 p-3.5 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] dark:text-[var(--color-accent)]" />
              Message logged in Margin Help Center &amp; Admin Support Queue.
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1 text-xs">
              <span className="font-semibold">Your Name</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-semibold">Email Address</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm"
              />
            </label>
          </div>
          <label className="block space-y-1 text-xs">
            <span className="font-semibold">Subject</span>
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm"
            />
          </label>
          <label className="block space-y-1 text-xs">
            <span className="font-semibold">Message</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2.5 text-sm"
            />
          </label>
          <button
            type="submit"
            className="rounded-xl bg-[var(--color-primary)] px-6 py-3 text-sm font-bold text-[var(--color-on-primary)] cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </main>
      <PublicFooter />
    </div>
  );
}
