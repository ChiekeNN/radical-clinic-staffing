const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * Verifies a Cloudflare Turnstile token server-side.
 * When TURNSTILE_SECRET_KEY is absent (local dev / preview) verification is
 * skipped so forms remain testable; set the key in production.
 */
export async function verifyTurnstile(
  token: string | undefined,
  ip?: string,
): Promise<{ ok: boolean; skipped?: boolean; reason?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false, reason: "Missing verification token" };

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success
      ? { ok: true }
      : { ok: false, reason: "Verification failed" };
  } catch (error) {
    console.error("[turnstile]", error);
    return { ok: false, reason: "Could not reach verification service" };
  }
}

export const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";