
export type RateLimitResult = { allowed: boolean; remaining: number; retryAfterSeconds: number };

const MAX = Math.max(1, Number(process.env.CONTACT_RATE_LIMIT_MAX ?? 5) || 5);
const WINDOW_SECONDS = Math.max(10, Number(process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS ?? 600) || 600);

/* ── In-memory fixed window (per server instance) ─────────────────────── */
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export function memoryRateLimit(key: string, max = MAX, windowSeconds = WINDOW_SECONDS, now = Date.now()): RateLimitResult {
  // Opportunistic cleanup keeps the map bounded.
  if (buckets.size > 5_000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  }
  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return { allowed: true, remaining: max - 1, retryAfterSeconds: 0 };
  }
  existing.count += 1;
  const retryAfterSeconds = Math.ceil((existing.resetAt - now) / 1000);
  return { allowed: existing.count <= max, remaining: Math.max(0, max - existing.count), retryAfterSeconds };
}

export function __resetMemoryRateLimit() {
  buckets.clear();
}

/* ── Upstash Redis REST (shared across serverless instances) ─────────── */
async function upstashRateLimit(key: string, url: string, token: string): Promise<RateLimitResult> {
  const redisKey = `outshift:contact:${key}`;
  const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["INCR", redisKey],
      ["EXPIRE", redisKey, String(WINDOW_SECONDS), "NX"],
      ["TTL", redisKey],
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(3_000),
  });
  if (!response.ok) throw new Error(`Upstash responded ${response.status}`);
  const [incr, , ttl] = (await response.json()) as { result: number }[];
  const count = Number(incr?.result ?? 0);
  const retry = Math.max(0, Number(ttl?.result ?? WINDOW_SECONDS));
  return { allowed: count <= MAX, remaining: Math.max(0, MAX - count), retryAfterSeconds: retry };
}

/**
 * Rate-limits contact submissions per client key (IP).
 * Uses Upstash when configured, otherwise a per-instance in-memory window.
 * If Upstash is unreachable we fall back to memory rather than dropping leads.
 */
export async function rateLimit(key: string): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (url && token) {
    try {
      return await upstashRateLimit(key, url, token);
    } catch (error) {
      console.error("[contact] Upstash rate limit unavailable, using memory fallback", error);
    }
  }
  return memoryRateLimit(key);
}
