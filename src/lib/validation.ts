import { z } from "zod";

/**
 * Zod v4 schemas. Custom messages are attached via `.refine()` / `.check()`
 * friendly helpers so the error strings stay readable in the UI.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const trimmed = (max: number, label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} is too long`);

export const emailField = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(200, "That email is suspiciously long")
  .refine((v) => EMAIL_RE.test(v), "That doesn't look like a valid email");

export const phoneField = z
  .string()
  .trim()
  .min(7, "Phone number is required")
  .max(48, "That phone number is too long")
  .refine(
    (v) => /^[0-9+()\-.\s]{7,}$/.test(v),
    "Enter a phone number we can actually dial",
  );

export const MAX_CV_BYTES = 5 * 1024 * 1024;
export const CV_EXTENSIONS = [".pdf", ".doc", ".docx"];

export const consentField = z
  .boolean()
  .refine((v) => v === true, "We need your consent to continue");

export const contactSchema = z.object({
  name: trimmed(160, "Name"),
  email: emailField,
  phone: z.string().trim().max(48).optional().or(z.literal("")),
  audience: z.enum(["startup", "candidate"]),
  message: z
    .string()
    .trim()
    .min(10, "Give us at least a sentence to work with")
    .max(4000, "That's a lot — trim it to 4000 characters"),
  consent: consentField,
  turnstileToken: z.string().optional(),
  cvFileName: z.string().max(240).optional(),
  cvFileSize: z.number().int().max(MAX_CV_BYTES).optional(),
});

export const candidateSchema = z.object({
  name: trimmed(160, "Name"),
  email: emailField,
  phone: phoneField,
  linkedin: z
    .string()
    .trim()
    .min(4, "LinkedIn profile is required")
    .max(300, "That URL is too long")
    .refine(
      (v) => /linkedin\.com\//i.test(v) || /^[\w\-.]{3,}$/i.test(v),
      "Paste your full LinkedIn URL or handle",
    ),
  expertise: trimmed(120, "Area of expertise"),
  consent: consentField,
  turnstileToken: z.string().optional(),
  cvFileName: z.string().max(240).optional(),
  cvFileSize: z.number().int().max(MAX_CV_BYTES).optional(),
});

export const newsletterSchema = z.object({
  email: emailField,
  source: z.string().trim().max(60).optional(),
  turnstileToken: z.string().optional(),
});

export const caseStudySchema = z.object({
  slug: trimmed(120, "Slug").refine(
    (v) => /^[a-z0-9-]+$/.test(v),
    "Lowercase letters, numbers and hyphens only",
  ),
  title: trimmed(300, "Title"),
  tag: trimmed(60, "Tag"),
  problem: trimmed(4000, "Problem"),
  solution: trimmed(4000, "Solution"),
  impact: trimmed(4000, "Impact"),
  metric: z.string().trim().max(24).default(""),
  metricLabel: z.string().trim().max(120).default(""),
  published: z.boolean().default(true),
});

export const statSchema = z.object({
  key: trimmed(60, "Key"),
  value: z.coerce.number().int().min(0).max(1_000_000),
  prefix: z.string().trim().max(8).default(""),
  suffix: z.string().trim().max(8).default(""),
  label: trimmed(120, "Label"),
  detail: z.string().trim().max(1000).default(""),
  accent: z.enum(["lime", "magenta", "cyan", "amber"]).default("lime"),
});

export const testimonialSchema = z.object({
  quote: trimmed(2000, "Quote"),
  name: trimmed(120, "Name"),
  role: z.string().trim().max(120).default(""),
  company: z.string().trim().max(120).default(""),
  published: z.boolean().default(true),
});

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(8, "Password must be at least 8 characters"),
});

/* ------------------------------------------------------------------
   Patch schemas. Deliberately default-free: a PATCH that omits a key
   must leave that column untouched rather than resetting it.
------------------------------------------------------------------- */

const optStr = (max: number) => z.string().trim().max(max).optional();

export const caseStudyPatchSchema = z.object({
  slug: optStr(120),
  title: optStr(300),
  tag: optStr(60),
  problem: optStr(4000),
  solution: optStr(4000),
  impact: optStr(4000),
  metric: optStr(24),
  metricLabel: optStr(120),
  published: z.boolean().optional(),
});

export const statPatchSchema = z.object({
  key: optStr(60),
  value: z.coerce.number().int().min(0).max(1_000_000).optional(),
  prefix: optStr(8),
  suffix: optStr(8),
  label: optStr(120),
  detail: optStr(1000),
  accent: z.enum(["lime", "magenta", "cyan", "amber"]).optional(),
});

export const testimonialPatchSchema = z.object({
  quote: optStr(2000),
  name: optStr(120),
  role: optStr(120),
  company: optStr(120),
  published: z.boolean().optional(),
});

/** Drop keys the client didn't send so Drizzle leaves those columns alone. */
export function definedOnly<T extends Record<string, unknown>>(input: T) {
  return Object.fromEntries(
    Object.entries(input).filter(([, v]) => v !== undefined),
  ) as Partial<T>;
}

export type ContactInput = z.infer<typeof contactSchema>;
export type CandidateInput = z.infer<typeof candidateSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

/** Flatten a ZodError into `{ field: message }` for form display. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}