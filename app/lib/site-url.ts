const LIVE_SHOP = "https://femalebazaar.com";

export function getSiteUrl() {
  const raw = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_FRONTEND_URL ||
    ""
  ).replace(/\/$/, "");

  if (raw.includes("localhost") || raw.includes("127.0.0.1")) return raw;
  if (!raw || /dashboard\.femalebazaar\.com/i.test(raw)) return LIVE_SHOP;
  return raw;
}
