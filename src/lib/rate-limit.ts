// In-memory limiter: enough for a single Node.js process, which is how the site
// runs on Hostinger. Counts reset on restart.
const buckets = new Map<string, { count: number; resetAt: number }>();
const MAX_BUCKETS = 10_000;

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  if (buckets.size >= MAX_BUCKETS) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
    if (buckets.size >= MAX_BUCKETS) buckets.clear();
  }
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}

export function clientIp(getHeader: (name: string) => string | null | undefined): string {
  return (
    getHeader("x-forwarded-for")?.split(",")[0].trim() ||
    getHeader("x-real-ip")?.trim() ||
    "unknown"
  ).slice(0, 64);
}
