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
              ? "border-b-2 border-fb-pink pb-0.5 text-[12px] font-semibold text-fb-pink"
              : "text-[12px] font-medium text-fb-charcoal transition hover:text-fb-pink"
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
              ? "text-[10px] text-fb-pink transition-transform duration-300"
              : "text-[10px] text-fb-mute transition-transform duration-300 hover:text-fb-pink"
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
        <div className="fb-mega-panel overflow-hidden rounded-3xl border border-fb-line/80 bg-white shadow-[0_24px_80px_rgba(234,0,102,0.16)]">
          <div className="h-1 w-full bg-[linear-gradient(90deg,#ea0066,#ff4d8d,#ea0066)]" />

          <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
            <div className="bg-[radial-gradient(ellipse_at_top_left,rgba(234,0,102,0.08),transparent_45%),linear-gradient(180deg,#fff,#fff8fb)] p-5 sm:p-6">
              <div className="mb-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-fb-pink uppercase">
                    Explore soft
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl text-fb-ink">
                    Shop by Category
                  </h3>
                </div>
                <Link
                  href="/categories"
                  onClick={() => setOpen(false)}
                  className="hidden text-xs font-bold tracking-[0.12em] text-fb-pink uppercase hover:underline sm:inline"
                >
                  View page →
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {categoryMenu.map((category, index) => (
                  <div
                    key={category.slug}
                    className="rounded-2xl border border-white/80 bg-white/80 p-3.5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-fb-pink/30 hover:shadow-md"
                    onMouseEnter={() => setFeaturedSlug(category.slug)}
                  >
                    <Link
                      href={categoryHref(category.slug)}
                      onClick={() => setOpen(false)}
                      className="group mb-3 flex items-center gap-2"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-fb-pink-wash text-[11px] font-bold text-fb-pink">
                        0{index + 1}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-fb-ink group-hover:text-fb-pink">
                          {category.name}
                        </span>
                        <span className="block text-[11px] text-fb-mute">
                          {category.blurb}
                        </span>
                      </span>
                    </Link>

                    <ul className="space-y-1.5 border-t border-fb-line/80 pt-3">
                      {category.subs.map((sub) => (
                        <li key={sub.slug}>
                          <Link
                            href={categoryHref(category.slug, sub.slug)}
                            onClick={() => setOpen(false)}
                            className="group/link flex items-center justify-between rounded-lg px-1.5 py-1 text-[12px] text-fb-charcoal transition hover:bg-fb-pink-wash hover:text-fb-pink"
                          >
                            <span>{sub.name}</span>
                            <span className="translate-x-0 text-fb-pink opacity-0 transition group-hover/link:translate-x-0.5 group-hover/link:opacity-100">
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

            <aside className="relative hidden min-h-[320px] overflow-hidden bg-fb-ink lg:block">
              {featured?.image ? (
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  className="object-cover opacity-80 transition duration-500"
                  sizes="320px"
                />
              ) : (
                <div className="absolute inset-0 bg-fb-pink" />
              )}
              {featured ? (
                <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[10px] font-bold tracking-[0.2em] text-fb-pink-soft uppercase">
                  Featured
                </p>
                <h4 className="mt-1 font-[family-name:var(--font-display)] text-3xl">
                  {featured.name}
                </h4>
                <p className="mt-1 text-sm text-white/75">{featured.blurb}</p>
                <Link
                  href={categoryHref(featured.slug)}
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex h-10 items-center rounded-full bg-fb-pink px-5 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep"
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
