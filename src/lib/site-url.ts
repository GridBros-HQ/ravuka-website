// Prefer the configured site URL, then the Ravuka Technologies domain.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://ravuka.tech"
).replace(/\/+$/, "");
