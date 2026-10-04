"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categoryHref } from "../lib/categories";
import { useCategoryMenu } from "../lib/useCategoryMenu";

type CategoriesMegaMenuProps = {
  active?: boolean;
};

export default function CategoriesMegaMenu({
  active = false,
}: CategoriesMegaMenuProps) {
  const { items: categoryMenu } = useCategoryMenu();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [featuredSlug, setFeaturedSlug] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const featured = categoryMenu.find((item) => item.slug === featuredSlug) || categoryMenu[0];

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
          href="/categories"
          className={
            active || open
              ? "border-b-2 border-zirah-black pb-0.5 text-[12px] font-semibold text-zirah-black"
              : "text-[12px] font-medium text-zirah-charcoal transition hover:text-zirah-black"
          }
        >
          Categories
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-label="Open categories menu"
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
        className={`invisible absolute top-full left-1/2 z-50 w-[min(92vw,980px)] -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2"
        }`}
      >
        <div className="zirah-mega-panel flex max-h-[min(70vh,calc(100dvh-5.5rem))] flex-col overflow-hidden rounded-3xl border border-zirah-stone-light/80 bg-white shadow-[0_24px_80px_rgba(234,0,102,0.16)]">
          <div className="h-1 w-full shrink-0 bg-[linear-gradient(90deg,#ea0066,#ff4d8d,#ea0066)]" />

          <div className="grid min-h-0 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
            <div className="zirah-mega-scroll max-h-[min(70vh,calc(100dvh-5.5rem))] min-h-0 overflow-y-auto bg-[radial-gradient(ellipse_at_top_left,rgba(234,0,102,0.08),transparent_45%),linear-gradient(180deg,#fff,#fff8fb)] p-4 sm:p-5 lg:max-h-[min(calc(70vh-4px),calc(100dvh-5.75rem))]">
              <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-end justify-between gap-3 bg-[linear-gradient(180deg,#fff_70%,transparent)] px-4 pb-2 sm:-mx-5 sm:px-5">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-zirah-black uppercase">
                    Explore soft
                  </p>
                  <h3 className="mt-1 font-primary text-xl text-zirah-ink sm:text-2xl">
                    Shop by Category
                  </h3>
                </div>
                <Link
                  href="/categories"
                  onClick={() => setOpen(false)}
                  className="hidden shrink-0 text-xs font-bold tracking-[0.12em] text-zirah-black uppercase hover:underline sm:inline"
                >
                  View page →
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {categoryMenu.map((category, index) => (
                  <div
                    key={category.slug}
                    className="rounded-2xl border border-white/80 bg-white/80 p-3 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-zirah-black/30 hover:shadow-md"
                    onMouseEnter={() => setFeaturedSlug(category.slug)}
                  >
                    <Link
                      href={categoryHref(category.slug)}
                      onClick={() => setOpen(false)}
                      className="group mb-2.5 flex items-center gap-2"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zirah-stone-light text-[11px] font-bold text-zirah-black">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-zirah-ink group-hover:text-zirah-black">
                          {category.name}
                        </span>
                        <span className="block truncate text-[11px] text-zirah-graphite">
                          {category.blurb}
                        </span>
                      </span>
                    </Link>

                    <ul className="space-y-1 border-t border-zirah-stone-light/80 pt-2.5">
                      {category.subs.map((sub) => (
                        <li key={sub.slug}>
                          <Link
                            href={categoryHref(category.slug, sub.slug)}
                            onClick={() => setOpen(false)}
                            className="group/link flex items-center justify-between rounded-lg px-1.5 py-1 text-[12px] text-zirah-charcoal transition hover:bg-zirah-stone-light hover:text-zirah-black"
                          >
                            <span className="truncate">{sub.name}</span>
                            <span className="translate-x-0 text-zirah-black opacity-0 transition group-hover/link:translate-x-0.5 group-hover/link:opacity-100">
                              →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <aside className="relative hidden min-h-0 overflow-hidden bg-zirah-ink lg:block">
              {featured?.image ? (
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  className="object-cover opacity-80 transition duration-500"
                  sizes="320px"
                />
              ) : (
                <div className="absolute inset-0 bg-zirah-black" />
              )}
              {featured ? (
                <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="text-[10px] font-bold tracking-[0.2em] text-zirah-charcoal uppercase">
                  Featured
                </p>
                <h4 className="mt-1 font-primary text-2xl xl:text-3xl">
                  {featured.name}
                </h4>
                <p className="mt-1 line-clamp-2 text-sm text-white/75">{featured.blurb}</p>
                <Link
                  href={categoryHref(featured.slug)}
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex h-10 items-center rounded-full bg-zirah-black px-5 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition hover:bg-zirah-black"
                >
                  Shop {featured.name}
                </Link>
              </div>
                </>
              ) : null}
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
