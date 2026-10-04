"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { shopFilters } from "../data/shopFilters";

type ShopMegaMenuProps = {
  active?: boolean;
};

const icons: Record<string, string> = {
  new: "✦",
  "best-sellers": "★",
  sale: "%",
  all: "◎",
};

export default function ShopMegaMenu({ active = false }: ShopMegaMenuProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  function clearCloseTimer() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openMenu() {
    clearCloseTimer();
    setOpen(true);
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  }

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
      clearCloseTimer();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <div className="inline-flex items-center gap-1">
        <Link
          href="/collections"
          className={
            active || open
              ? "border-b-2 border-zirah-black pb-0.5 text-[12px] font-semibold text-zirah-black"
              : "text-[12px] font-medium text-zirah-charcoal transition hover:text-zirah-black"
          }
        >
          Shop
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-label="Open shop menu"
          onClick={() => setOpen((v) => !v)}
          className={
            active || open
              ? "text-[10px] text-zirah-black transition-transform duration-300"
              : "text-[10px] text-zirah-graphite transition-transform duration-300 hover:text-zirah-black"
          }
        >
          <span className={`inline-block ${open ? "rotate-180" : ""}`}>▾</span>
        </button>
      </div>

      <div
        className={`invisible absolute top-full left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2"
        }`}
      >
        <div className="zirah-mega-panel overflow-hidden rounded-3xl border border-zirah-stone-light/80 bg-white shadow-[0_24px_80px_rgba(234,0,102,0.16)]">
          <div className="h-1 w-full bg-[linear-gradient(90deg,#ea0066,#ff4d8d,#c40055)]" />

          <div className="bg-[radial-gradient(ellipse_at_top,rgba(234,0,102,0.08),transparent_55%),linear-gradient(180deg,#fff,#fff7fa)] p-4">
            <p className="px-1 text-[10px] font-bold tracking-[0.22em] text-zirah-black uppercase">
              Shop filters
            </p>
            <h3 className="mt-1 px-1 font-primary text-xl text-zirah-ink">
              Find your edit
            </h3>

            <ul className="mt-4 space-y-2">
              {shopFilters.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-2xl border border-transparent bg-white/80 px-3 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-zirah-black/25 hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-zirah-stone-light text-sm font-bold text-zirah-black transition group-hover:bg-zirah-black group-hover:text-white">
                      {icons[item.slug]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-zirah-ink group-hover:text-zirah-black">
                          {item.name}
                        </span>
                        {item.badge && (
                          <span
                            className={
                              item.slug === "sale"
                                ? "rounded-full bg-zirah-black px-2 py-0.5 text-[9px] font-bold tracking-wide text-white"
                                : "rounded-full bg-zirah-stone-light px-2 py-0.5 text-[9px] font-bold tracking-wide text-zirah-black"
                            }
                          >
                            {item.badge}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-zirah-graphite">
                        {item.blurb}
                      </span>
                    </span>
                    <span className="text-zirah-black opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
