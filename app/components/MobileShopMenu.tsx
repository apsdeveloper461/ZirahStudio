"use client";

import Link from "next/link";
import { useState } from "react";
import { shopFilters } from "../data/shopFilters";

export default function MobileShopMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex shrink-0 items-center gap-1">
      <Link href="/collections" className="text-[11px] font-semibold text-zirah-charcoal">
        Shop
      </Link>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open shop menu"
        className="text-[11px] font-semibold text-zirah-charcoal"
      >
        {open ? "▴" : "▾"}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 border-b border-zirah-stone-light bg-white px-4 py-3 shadow-lg">
          <ul className="space-y-1">
            <li>
              <Link
                href="/collections"
                onClick={() => setOpen(false)}
                className="mb-1 flex items-center justify-center rounded-xl bg-zirah-black px-3 py-2.5 text-sm font-semibold text-white"
              >
                Go to Shop Page
              </Link>
            </li>
            {shopFilters.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-zirah-stone-light bg-zirah-stone-light/40 px-3 py-2.5 text-sm font-semibold text-zirah-ink"
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="rounded-full bg-zirah-black px-2 py-0.5 text-[9px] font-bold text-white">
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
