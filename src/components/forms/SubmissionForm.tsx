"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { Button } from "@/components/primitives/Button";
import { IconCheck, IconFlask } from "@/components/Icons";
import {
  ConsentField,
  FileField,
  SelectField,
  TextAreaField,
  TextField,
} from "./Fields";
import { Turnstile } from "./Turnstile";
import {
  candidateSchema,
  contactSchema,
  fieldErrors,
  MAX_CV_BYTES,
  CV_EXTENSIONS,
} from "@/lib/validation";

type Variant = "contact" | "candidate";

type Copy = {
  consentLabel: string;
  successTitle: string;
  successBody: string;
  expertiseOptions?: readonly string[];
};

export function SubmissionForm({
  variant,
  copy,
  compact = false,
}: {
  variant: Variant;
  copy: Copy;
  compact?: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>({
    name: "",
    email: "",
    phone: "",
    audience: "startup",
    message: "",
    linkedin: "",
    expertise: "",
  });
  const [consent, setConsent] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [serverError, setServerError] = useState("");

  const set = (k: string) => (v: string) =>
    setValues((prev) => ({ ...prev, [k]: v }));

  const onToken = useCallback((t: string | null) => setToken(t), []);

  const handleFile = (f: File | null) => {
    if (!f) {
      setFile(null);
      setErrors((e) => ({ ...e, cv: "" }));
      return;
    }
    const lower = f.name.toLowerCase();
    if (!CV_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      setErrors((e) => ({ ...e, cv: "Only PDF, DOC or DOCX files" }));
      return;
    }
    if (f.size > MAX_CV_BYTES) {
      setErrors((e) => ({
        ...e,
        cv: `That file is ${(f.size / 1024 / 1024).toFixed(1)}MB — the limit is 5MB`,
      }));
      return;
    }
    setErrors((e) => ({ ...e, cv: "" }));
    setFile(f);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");

    const payload =
      variant === "contact"
        ? {
            name: values.name,
            email: values.email,
            phone: values.phone,
            audience: values.audience,
            message: values.message,
            consent,
          }
        : {
            name: values.name,
            email: values.email,
            phone: values.phone,
            linkedin: values.linkedin,
            expertise: values.expertise,
            consent,
          };

    const schema = variant === "contact" ? contactSchema : candidateSchema;
    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    if (errors.cv) return;

    setErrors({});
    setState("sending");

    const body = new FormData();
    Object.entries(payload).forEach(([k, v]) =>
      body.append(k, typeof v === "boolean" ? String(v) : v),
    );
    if (token) body.append("turnstileToken", token);
    if (file) {
      body.append("cv", file);
      body.append("cvFileName", file.name);
      body.append("cvFileSize", String(file.size));
    }

    try {
      const res = await fetch(
        variant === "contact" ? "/api/contact" : "/api/candidates",
        { method: "POST", body },
      );
      const data = (await res.json()) as {
        ok?: boolean;
        errors?: Record<string, string>;
        message?: string;
      };
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.message ?? "Something went wrong. Please try again.",
        );
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setServerError(
        "We couldn't reach the lab. Check your connection and try again.",
      );
      setState("error");
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="status"
            aria-live="polite"
            className="rounded-3xl border border-petri-300 bg-petri-50 p-8 text-center md:p-12"
          >
            <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-petri-900 text-lime-acid">
              <IconCheck className="h-8 w-8" />
            </span>
            <h3 className="text-2xl text-petri-950">{copy.successTitle}</h3>
            <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-slate-cool">
              {copy.successBody}
            </p>
            <button
              type="button"
              onClick={() => {
                setValues({
                  name: "",
                  email: "",
                  phone: "",
                  audience: "startup",
                  message: "",
                  linkedin: "",
                  expertise: "",
                });
                setConsent(false);
                setFile(null);
                setState("idle");
              }}
              className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-petri-700 underline underline-offset-4 hover:text-magenta-deep"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={false}
            exit={{ opacity: 0 }}
            className="grid gap-5"
          >
            <div
              className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}
            >
              <TextField
                id="name"
                label="Full name"
                autoComplete="name"
                placeholder="Dr. Rosalind Franklin"
                value={values.name}
                error={errors.name}
                onChange={(e) => set("name")(e.target.value)}
              />
              <TextField
                id="email"
                label="Email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@lab.com"
                value={values.email}
                error={errors.email}
                onChange={(e) => set("email")(e.target.value)}
              />
            </div>

            {variant === "contact" ? (
              <>
                <div
                  className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}
                >
                  <TextField
                    id="phone"
                    label="Phone"
                    type="tel"
                    optional
                    autoComplete="tel"
                    placeholder="(508) 555-0134"
                    value={values.phone}
                    error={errors.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                  />
                  <fieldset>
                    <legend className="mb-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-petri-800">
                      I am a
                    </legend>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { v: "startup", l: "Start-up", d: "I'm hiring" },
                        { v: "candidate", l: "Candidate", d: "I'm exploring" },
                      ].map((o) => {
                        const active = values.audience === o.v;
                        return (
                          <label
                            key={o.v}
                            className={[
                              "cursor-pointer rounded-xl border px-4 py-2.5 transition-all duration-200",
                              active
                                ? "border-petri-600 bg-petri-900 text-paper shadow-[0_10px_26px_-16px_rgba(6,59,55,0.9)]"
                                : "border-mist bg-white/80 text-petri-900 hover:border-petri-400",
                            ].join(" ")}
                          >
                            <input
                              type="radio"
                              name="audience"
                              value={o.v}
                              checked={active}
                              onChange={() => set("audience")(o.v)}
                              className="sr-only"
                            />
                            <span className="block text-[0.9rem] font-semibold">
                              {o.l}
                            </span>
                            <span
                              className={`block font-mono text-[0.65rem] ${active ? "text-lime-acid" : "text-slate-cool"}`}
                            >
                              {o.d}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>
                <TextAreaField
                  id="message"
                  label="What are you working on?"
                  placeholder="The role, the science, the timeline — or just say hello."
                  value={values.message}
                  error={errors.message}
                  onChange={(e) => set("message")(e.target.value)}
                />
                <FileField
                  id="cv"
                  label="Attach a CV"
                  fileName={file?.name}
                  error={errors.cv}
                  onFile={handleFile}
                />
              </>
            ) : (
              <>
                <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
                  <TextField
                    id="phone"
                    label="Phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(508) 555-0134"
                    value={values.phone}
                    error={errors.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                  />
                  <TextField
                    id="linkedin"
                    label="LinkedIn"
                    placeholder="linkedin.com/in/yourname"
                    value={values.linkedin}
                    error={errors.linkedin}
                    onChange={(e) => set("linkedin")(e.target.value)}
                  />
                </div>
                <SelectField
                  id="expertise"
                  label="Area of expertise"
                  placeholder="Pick the closest match"
                  options={copy.expertiseOptions ?? []}
                  value={values.expertise}
                  error={errors.expertise}
                  onChange={(e) => set("expertise")(e.target.value)}
                />
                <FileField
                  id="cv"
                  label="Your CV"
                  fileName={file?.name}
                  error={errors.cv}
                  onFile={handleFile}
                  hint="PDF, DOC or DOCX · max 5MB · never shared without your yes"
                />
              </>
            )}

            <ConsentField
              id="consent"
              label={copy.consentLabel}
              checked={consent}
              error={errors.consent}
              onChange={setConsent}
            />

            <Turnstile onToken={onToken} />

            {serverError && (
              <p
                role="alert"
                className="rounded-xl border border-danger/40 bg-danger/[0.06] px-4 py-3 text-[0.85rem] font-medium text-danger"
              >
                {serverError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                type="submit"
                size="lg"
                disabled={state === "sending"}
                withArrow={state !== "sending"}
              >
                {state === "sending" ? (
                  <span className="inline-flex items-center gap-2">
                    <IconFlask className="h-4 w-4 animate-pulse" />
                    Running the assay…
                  </span>
                ) : variant === "contact" ? (
                  "Send message"
                ) : (
                  "Join the network"
                )}
              </Button>
              <p className="font-mono text-[0.68rem] leading-relaxed text-slate-cool">
                No spam. No CV blasting.
                <br />
                Unsubscribe with one email.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}