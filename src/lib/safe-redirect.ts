/** Only allow redirects to paths on this site, never to another website. */
export function safeCallbackPath(value: string | null | undefined, fallback = "/dashboard"): string {
  if (!value) return fallback;
  try {
    const base = "https://internal.invalid";
    const url = new URL(value, base);
    if (url.origin !== base || !value.startsWith("/")) return fallback;
    return url.pathname + url.search + url.hash;
  } catch {
    return fallback;
  }
}
