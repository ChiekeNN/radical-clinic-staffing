"use client";

import { useState } from "react";
import { IconArrow, IconCheck } from "@/components/Icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.message ?? "That didn't work — try again.");
        setState("error");
        return;
      }
      setState("done");
      setEmail("");
    } catch {
      setError("Network error. Try again in a moment.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p
        role="status"
        className="inline-flex items-center gap-2 rounded-full border border-lime-acid/40 bg-lime-acid/10 px-4 py-3 text-[0.85rem] font-medium text-lime-acid"
      >
        <IconCheck className="h-4 w-4" />
        Subscribed. One good email a month, no more.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm" noValidate>
      <label
        htmlFor="newsletter-email"
        className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-petri-300"
      >
        The Monthly Aliquot
      </label>
      <div className="flex items-stretch gap-2">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@lab.com"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? "newsletter-error" : undefined}
          className="min-w-0 flex-1 rounded-full border border-petri-700 bg-petri-900/70 px-4 py-2.5 text-[0.88rem] text-paper outline-none transition-colors placeholder:text-petri-400 focus:border-lime-acid"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-lime-acid px-4 py-2.5 text-[0.85rem] font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
        >
          {state === "sending" ? "…" : "Join"}
          <IconArrow className="h-4 w-4" />
        </button>
      </div>
      {state === "error" && (
        <p id="newsletter-error" role="alert" className="mt-2 text-[0.78rem] text-danger">
          {error}
        </p>
      )}
      <p className="mt-2 text-[0.72rem] leading-relaxed text-petri-200/75">
        Hiring-market notes for biotech founders. Unsubscribe anytime.
      </p>
    </form>
  );
}