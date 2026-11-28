import { NextResponse } from "next/server";
import { db } from "@/db";
import { candidateRegistrations } from "@/db/schema";
import {
  candidateSchema,
  CV_EXTENSIONS,
  fieldErrors,
  MAX_CV_BYTES,
} from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  candidateAutoReplyTemplate,
  candidateTeamTemplate,
  sendMail,
  teamEmail,
} from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const limit = rateLimit(`candidate:${ip}`, 5);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many submissions. Try again in ${limit.retryAfter}s.`,
      },
      { status: 429 },
    );
  }

  let raw: Record<string, unknown> = {};
  let cvName: string | undefined;
  let cvSize: number | undefined;

  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    form.forEach((value, key) => {
      if (key === "cv" && value instanceof File) {
        if (value.size > 0) {
          cvName = value.name;
          cvSize = value.size;
        }
        return;
      }
      raw[key] = typeof value === "string" ? value : "";
    });
  } else {
    raw = (await request.json()) as Record<string, unknown>;
  }

  if (cvName) {
    const lower = cvName.toLowerCase();
    if (!CV_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      return NextResponse.json(
        { ok: false, errors: { cv: "Only PDF, DOC or DOCX files" } },
        { status: 400 },
      );
    }
    if (cvSize && cvSize > MAX_CV_BYTES) {
      return NextResponse.json(
        { ok: false, errors: { cv: "That file is over the 5MB limit" } },
        { status: 400 },
      );
    }
  }

  const parsed = candidateSchema.safeParse({
    ...raw,
    consent: raw.consent === true || raw.consent === "true",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: fieldErrors(parsed.error) },
      { status: 400 },
    );
  }

  const data = parsed.data;

  const bot = await verifyTurnstile(data.turnstileToken, ip);
  if (!bot.ok) {
    return NextResponse.json(
      { ok: false, message: bot.reason ?? "Verification failed" },
      { status: 400 },
    );
  }

  try {
    await db.insert(candidateRegistrations).values({
      name: data.name,
      email: data.email,
      phone: data.phone,
      linkedin: data.linkedin,
      expertise: data.expertise,
      consent: true,
      cvFileName: cvName ?? data.cvFileName ?? null,
      cvFileSize: cvSize ?? data.cvFileSize ?? null,
    });
  } catch (error) {
    console.error("[api/candidates] insert failed", error);
    return NextResponse.json(
      { ok: false, message: "We couldn't save that. Please try again." },
      { status: 500 },
    );
  }

  const team = candidateTeamTemplate({
    name: data.name,
    email: data.email,
    phone: data.phone,
    linkedin: data.linkedin,
    expertise: data.expertise,
    cvFileName: cvName ?? data.cvFileName,
  });
  const auto = candidateAutoReplyTemplate(data.name);

  await Promise.allSettled([
    sendMail({ to: teamEmail(), ...team, replyTo: data.email }),
    sendMail({ to: data.email, ...auto }),
  ]);

  return NextResponse.json({ ok: true });
}