"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MoleculeField, PetriRings } from "@/components/MoleculeField";
import { LogoMark } from "@/components/Logo";
import { TextField } from "@/components/forms/Fields";
import { Button } from "@/components/primitives/Button";
import { adminHint } from "@/content/admin";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setErrors({});
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        errors?: Record<string, string>;
        message?: string;
      };
      if (!res.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setMessage(data.message ?? "Sign-in failed.");
        setBusy(false);
        return;
      }
      router.refresh();
    } catch {
      setMessage("Network error — try again.");
      setBusy(false);
    }
  }

  return (
    <div className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-petri-950 px-5 py-20 text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 u-mesh opacity-[0.22] u-drift"
      />
      <MoleculeField count={22} seed={137} opacity={0.45} />
      <PetriRings className="-left-40 bottom-[-12rem] h-[34rem] w-[34rem] opacity-30 u-orbit" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex items-center gap-3">
          <LogoMark className="h-11 w-11" />
          <div>
            <p className="font-display text-lg font-bold leading-none">
              Radical Console
            </p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-petri-300">
              Staff access only
            </p>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="rounded-[1.5rem] border border-petri-800 bg-petri-900/60 p-7 backdrop-blur-sm md:p-8"
        >
          <h1 className="text-2xl">Sign in</h1>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-petri-200/70">
            Submissions, case studies, stats and testimonials live behind this
            door.
          </p>

          <div className="mt-6 grid gap-4 [&_label]:text-petri-100 [&_input]:border-petri-700 [&_input]:bg-petri-950/70 [&_input]:text-paper">
            <TextField
              id="email"
              label="Work email"
              type="email"
              autoComplete="username"
              value={email}
              error={errors.email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@radicalclinicstaffing.com"
            />
            <TextField
              id="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              error={errors.password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {message && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-[0.85rem] font-medium text-[#ffb3ad]"
            >
              {message}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            className="mt-6 w-full"
            disabled={busy}
            withArrow={!busy}
          >
            {busy ? "Checking credentials…" : "Enter the console"}
          </Button>
        </form>

        {!configured && (
          <p className="mt-5 rounded-xl border border-amber-glow/35 bg-amber-glow/10 px-4 py-3 font-mono text-[0.7rem] leading-relaxed text-amber-glow">
            {adminHint}
          </p>
        )}
      </div>
    </div>
  );
}