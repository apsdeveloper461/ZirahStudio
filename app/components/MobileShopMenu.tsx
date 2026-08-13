"use client";

import Link from "next/link";
import { useState } from "react";
import { shopFilters } from "../data/shopFilters";

export default function MobileShopMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex shrink-0 items-center gap-1">
      <Link href="/collections" className="text-[11px] font-semibold text-fb-charcoal">
        Shop
      </Link>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open shop menu"
        className="text-[11px] font-semibold text-fb-charcoal"
      >
        {open ? "▴" : "▾"}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 border-b border-fb-line bg-white px-4 py-3 shadow-lg">
          <ul className="space-y-1">
            <li>
              <Link
                href="/collections"
                onClick={() => setOpen(false)}
                className="mb-1 flex items-center justify-center rounded-xl bg-fb-pink px-3 py-2.5 text-sm font-semibold text-white"
              >
                Go to Shop Page
              </Link>
            </li>
            {shopFilters.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-fb-line bg-fb-pink-mist/40 px-3 py-2.5 text-sm font-semibold text-fb-ink"
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="rounded-full bg-fb-pink px-2 py-0.5 text-[9px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
