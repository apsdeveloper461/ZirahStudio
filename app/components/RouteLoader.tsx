"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  startRouteProgress,
  stopRouteProgress,
  subscribeRouteProgress,
} from "../lib/route-progress";

const FAILSAFE_MS = 12000;
const OVERLAY_DELAY_MS = 180;

function isModifiedClick(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function navigationUrl(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#")) return null;
  if (anchor.target && anchor.target !== "_self") return null;
  if (anchor.hasAttribute("download")) return null;
  if (/^(mailto:|tel:|javascript:)/i.test(href)) return null;

  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return null;
    return url;
  } catch {
    return null;
  }
}

function isSamePlace(url: URL) {
  return url.pathname === window.location.pathname && url.search === window.location.search;
}

export default function RouteLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => subscribeRouteProgress(setPending), []);

  useEffect(() => {
    stopRouteProgress();
  }, [pathname, searchParams]);

  useEffect(() => {
    if (!pending) {
      setShowOverlay(false);
      return;
    }

    const overlayTimer = window.setTimeout(() => setShowOverlay(true), OVERLAY_DELAY_MS);
    const failsafe = window.setTimeout(() => stopRouteProgress(), FAILSAFE_MS);
    return () => {
      window.clearTimeout(overlayTimer);
      window.clearTimeout(failsafe);
    };
  }, [pending]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || isModifiedClick(event)) return;
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const url = navigationUrl(anchor);
      if (!url || isSamePlace(url)) return;
      startRouteProgress();
    };

    const onPopState = () => startRouteProgress();

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  if (!pending) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-live="polite" aria-busy="true">
      <div className="absolute inset-x-0 top-0 h-[3px] overflow-hidden bg-zirah-stone-light">
        <span className="zirah-route-bar block h-full w-1/3 bg-zirah-black" />
      </div>
      {showOverlay ? (
        <div className="flex h-full items-center justify-center bg-white/50 backdrop-blur-[2px]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg">
            <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-zirah-stone-light border-t-zirah-black" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
