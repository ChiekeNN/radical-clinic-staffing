type Bucket = { count: number; resetAt: number };

const globalStore = globalThis as typeof globalThis & {
  __rcsRateBuckets?: Map<string, Bucket>;
};

const buckets = globalStore.__rcsRateBuckets ?? new Map<string, Bucket>();
globalStore.__rcsRateBuckets = buckets;

/**
 * Fixed-window in-memory rate limiter. Adequate for a single Vercel region;
 * swap the Map for Upstash Redis if you scale to many instances.
 */
export function rateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
): { ok: boolean; remaining: number; retryAfter: number } {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1, retryAfter: 0 };
  }

  existing.count += 1;
  const remaining = Math.max(0, limit - existing.count);
  return {
    ok: existing.count <= limit,
    remaining,
    retryAfter: Math.ceil((existing.resetAt - now) / 1000),
  };
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "127.0.0.1";
}