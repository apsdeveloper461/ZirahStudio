"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import CategoriesMegaMenu from "./CategoriesMegaMenu";
import ShopMegaMenu from "./ShopMegaMenu";
import { useShop } from "../lib/ShopProvider";
import { pushRoute } from "../lib/route-progress";
import { fetchPublicProducts } from "../lib/products";
import { formatPrice, shopShowPrice } from "../lib/pack-price";
import type { Product } from "../data/products";

function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M20 20l-3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconUser() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5 19c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.6-7 10-7 10z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBag() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 8h11l-1 11h-9l-1-11z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9 8V7a3 3 0 016 0v1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DesktopNav() {
  const pathname = usePathname();
  const shopActive =
    pathname === "/collections" || pathname.startsWith("/products");
  const categoriesActive = pathname === "/categories";

  return (
    <nav className="hidden items-center gap-6 lg:flex xl:gap-7">
      <Link
        href="/"
        className={
          pathname === "/"
            ? "border-b-2 border-fb-pink pb-0.5 text-[12px] font-semibold text-fb-pink"
            : "text-[12px] font-medium text-fb-charcoal transition hover:text-fb-pink"
        }
      >
        Home
      </Link>

      <ShopMegaMenu active={shopActive} />
      <CategoriesMegaMenu active={categoriesActive} />

      <Link
        href="/about"
        className={
          pathname === "/about"
            ? "border-b-2 border-fb-pink pb-0.5 text-[12px] font-semibold text-fb-pink"
            : "text-[12px] font-medium text-fb-charcoal transition hover:text-fb-pink"
        }
      >
        About Us
      </Link>
      <Link
        href="/contact"
        className={
          pathname === "/contact"
            ? "border-b-2 border-fb-pink pb-0.5 text-[12px] font-semibold text-fb-pink"
            : "text-[12px] font-medium text-fb-charcoal transition hover:text-fb-pink"
        }
      >
        Contact Us
      </Link>
    </nav>
  );
}

export default function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [catalog, setCatalog] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const { cartCount, wishCount, customer } = useShop();

  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!searchOpen) return;
    inputRef.current?.focus();
    if (!catalog.length) {
      fetchPublicProducts().then(setCatalog);
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, catalog.length]);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return catalog
      .filter(
        (item) =>
          item.name.toLowerCase().includes(needle) ||
          item.category.toLowerCase().includes(needle),
      )
      .slice(0, 6);
  }, [catalog, query]);

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
  }

  function goSearch() {
    const needle = query.trim();
    if (!needle) return;
    setSearchOpen(false);
    pushRoute(router, `/collections?q=${encodeURIComponent(needle)}`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-fb-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-fb-ink transition hover:bg-fb-pink-wash hover:text-fb-pink lg:hidden"
          >
            <IconMenu />
          </button>

          <Link
            href="/"
            className="shrink-0 text-[13px] font-bold leading-none tracking-[0.12em] text-fb-ink sm:text-sm"
            aria-label="ZIRAH STUDIO home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="block">ZIRAH</span>
            <span className="mt-1 block text-[9px] font-medium tracking-[0.28em] text-fb-mute sm:text-[10px]">
              STUDIO
            </span>
          </Link>
        </div>

        <Suspense
          fallback={
            <nav className="hidden text-[12px] text-fb-charcoal lg:block">
              Loading menu...
            </nav>
          }
        >
          <DesktopNav />
        </Suspense>

        <div className="flex items-center gap-2.5 text-fb-ink sm:gap-3.5">
          <button
            type="button"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen((open) => !open);
            }}
            className={`transition hover:text-fb-pink ${searchOpen ? "text-fb-pink" : ""}`}
          >
            <IconSearch />
          </button>
          <Link
            href={customer ? "/account" : "/login"}
            aria-label="Account"
            className="transition hover:text-fb-pink"
          >
            <IconUser />
          </Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative transition hover:text-fb-pink"
          >
            <IconHeart />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-fb-pink px-1 text-[10px] font-semibold text-white">
              {wishCount}
            </span>
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative transition hover:text-fb-pink"
          >
            <IconBag />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-fb-pink px-1 text-[10px] font-semibold text-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {searchOpen ? (
        <div className="border-t border-fb-line bg-white">
          <form
            className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8"
            onSubmit={(event) => {
              event.preventDefault();
              goSearch();
            }}
          >
            <div className="flex items-center gap-2 rounded-xl border border-fb-line bg-fb-cream px-3 py-2 focus-within:border-fb-pink">
              <span className="text-fb-mute">
                <IconSearch />
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products and collections..."
                className="h-9 w-full bg-transparent text-sm text-fb-ink outline-none placeholder:text-fb-mute"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={closeSearch}
                className="text-sm text-fb-mute hover:text-fb-pink"
              >
                ✕
              </button>
            </div>

            {query.trim() ? (
              <div className="mt-2 overflow-hidden rounded-xl border border-fb-line bg-white shadow-sm">
                {matches.length ? (
                  <ul>
                    {matches.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/products/${item.id}`}
                          onClick={closeSearch}
                          className="flex items-center gap-3 px-3 py-2.5 hover:bg-fb-pink-mist"
                        >
                          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-fb-cream">
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-fb-ink">
                              {item.name}
                            </span>
                            <span className="block text-xs text-fb-mute">
                              {item.category} · {formatPrice(shopShowPrice(item))}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-3 text-sm text-fb-mute">No products found.</p>
                )}
                <button
                  type="submit"
                  className="block w-full border-t border-fb-line px-3 py-2.5 text-left text-xs font-bold tracking-wide text-fb-pink uppercase hover:bg-fb-pink-mist"
                >
                  View all results
                </button>
              </div>
            ) : null}
          </form>
        </div>
      ) : null}

      {menuOpen ? (
        <div className="border-t border-fb-line bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-fb-charcoal transition hover:bg-fb-pink-wash hover:text-fb-pink"
            >
              About Us
            </Link>
            <Link
              href="/collections?filter=sale"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-fb-pink transition hover:bg-fb-pink-wash"
            >
              Sale
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
