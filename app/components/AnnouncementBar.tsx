"use client";

import { useShop } from "../lib/ShopProvider";

export default function AnnouncementBar() {
  const { settings } = useShop();
  const amount = settings.freeShipMin.toLocaleString("en-PK");

  return (
    <div className="bg-fb-pink px-4 py-2.5 text-center text-[11px] font-semibold tracking-[0.12em] text-white uppercase sm:text-xs">
      <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span className="inline-flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M3 7h11v10H3V7zm11 3h4l3 3v4h-7v-7z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="7.5" cy="18.5" r="1.5" fill="currentColor" />
            <circle cx="17.5" cy="18.5" r="1.5" fill="currentColor" />
          </svg>
          Free shipping on orders over {settings.currency} {amount}
        </span>
        <span className="hidden text-white/50 sm:inline">|</span>
        <span className="inline-flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M4 7h16v12H4V7zm3 0V5a5 5 0 0110 0v2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          Discreet packaging
        </span>
        <span className="hidden text-white/50 md:inline">|</span>
        <span className="hidden items-center gap-2 md:inline-flex">
          Easy returns
        </span>
      </span>
    </div>
  );
}
