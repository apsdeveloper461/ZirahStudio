"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getApiUrl } from "../lib/api-url";

const API_URL = getApiUrl();
const VIEWER_KEY = "fb-viewer-id";

function viewerId() {
  const existing = window.localStorage.getItem(VIEWER_KEY);
  if (existing) return existing;
  const next =
    window.crypto?.randomUUID?.() || `v-${Date.now()}-${Math.random()}`;
  window.localStorage.setItem(VIEWER_KEY, next);
  return next;
}

export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    fetch(`${API_URL}/api/visits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname || "/",
        viewerId: viewerId(),
        referrer: document.referrer || "",
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }),
    }).catch(() => undefined);
  }, [pathname]);

  return null;
}
