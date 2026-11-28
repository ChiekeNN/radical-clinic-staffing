import { NextResponse } from "next/server";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { fieldErrors, newsletterSchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendMail, teamEmail } from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const limit = rateLimit(`newsletter:${ip}`, 8);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, message: "Slow down a moment and try again." },
      { status: 429 },
    );
  }

  const body = (await request.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    return NextResponse.json(
      { ok: false, errors, message: errors.email ?? "Invalid email" },
      { status: 400 },
    );
  }

  const bot = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!bot.ok) {
    return NextResponse.json(
      { ok: false, message: bot.reason ?? "Verification failed" },
      { status: 400 },
    );
  }

  try {
    await db
      .insert(newsletterSubscribers)
      .values({
        email: parsed.data.email.toLowerCase(),
        source: parsed.data.source ?? "footer",
      })
      .onConflictDoNothing({ target: newsletterSubscribers.email });
  } catch (error) {
    console.error("[api/newsletter] insert failed", error);
    return NextResponse.json(
      { ok: false, message: "We couldn't save that. Try again shortly." },
      { status: 500 },
    );
  }

  await sendMail({
    to: teamEmail(),
    subject: "New newsletter subscriber",
    html: `<p><strong>${parsed.data.email}</strong> subscribed via ${parsed.data.source ?? "footer"}.</p>`,
  });

  return NextResponse.json({ ok: true });
}