const LOCAL_API = "http://localhost:4000";
const LIVE_API = "https://api.femalebazaar.com";

function clean(url?: string) {
  return url?.replace(/\/$/, "") || "";
}

function isLocal(url: string) {
  return url.includes("localhost") || url.includes("127.0.0.1");
}

export function getApiUrl() {
  const configured = clean(process.env.NEXT_PUBLIC_API_URL);
  const live = clean(process.env.NEXT_PUBLIC_LIVE_API_URL) || LIVE_API;

  if (configured && !isLocal(configured)) return configured;
  if (process.env.NODE_ENV === "production") return live;
  return configured || LOCAL_API;
}
