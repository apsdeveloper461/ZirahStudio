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

  const links = [
    { label: "Shop All", href: "/collections" },
    { label: "Tops", href: "/collections?category=tops" },
    { label: "Bottoms", href: "/collections?category=bottoms" },
    { label: "Sets", href: "/collections?category=sets" },
    { label: "Accessories", href: "/collections?category=accessories" },
    { label: "About", href: "/about" },
  ];

  return (
    <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="text-[13px] font-bold tracking-[0.08em] text-zirah-charcoal uppercase transition-colors hover:text-zirah-black"
        >
          {link.label}
        </Link>
      ))}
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
    <header className="sticky top-0 z-40 border-b border-zirah-stone-light bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-zirah-ink transition hover:bg-zirah-stone-light hover:text-zirah-black lg:hidden"
          >
            <IconMenu />
          </button>

          <Link
            href="/"
            className="shrink-0 text-[13px] font-bold leading-none tracking-[0.12em] text-zirah-ink sm:text-sm"
            aria-label="ZIRAH STUDIO home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="block">ZIRAH</span>
            <span className="mt-1 block text-[9px] font-medium tracking-[0.28em] text-zirah-graphite sm:text-[10px]">
              STUDIO
            </span>
          </Link>
        </div>

        <Suspense
          fallback={
            <nav className="hidden text-[12px] text-zirah-charcoal lg:block">
              Loading menu...
            </nav>
          }
        >
          <DesktopNav />
        </Suspense>

        <div className="flex items-center gap-2.5 text-zirah-ink sm:gap-3.5">
          <button
            type="button"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen((open) => !open);
            }}
            className={`transition hover:text-zirah-black ${searchOpen ? "text-zirah-black" : ""}`}
          >
            <IconSearch />
          </button>
          <Link
            href={customer ? "/account" : "/login"}
            aria-label="Account"
            className="transition hover:text-zirah-black"
          >
            <IconUser />
          </Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative transition hover:text-zirah-black"
          >
            <IconHeart />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-zirah-black px-1 text-[10px] font-semibold text-white">
              {wishCount}
            </span>
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative transition hover:text-zirah-black"
          >
            <IconBag />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-zirah-black px-1 text-[10px] font-semibold text-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {searchOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-white/95 p-6 backdrop-blur-md sm:p-10">
          <button
            type="button"
            aria-label="Close search"
            onClick={closeSearch}
            className="absolute top-6 right-6 text-3xl font-light text-zirah-graphite transition-colors hover:text-zirah-black sm:top-10 sm:right-10"
          >
            ✕
          </button>
          
          <form
            className="mx-auto mt-20 w-full max-w-4xl flex-1"
            onSubmit={(event) => {
              event.preventDefault();
              goSearch();
            }}
          >
            <div className="border-b-2 border-zirah-black pb-4">
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What are you looking for?"
                className="w-full bg-transparent font-primary text-4xl text-zirah-ink outline-none placeholder:text-zirah-stone-light sm:text-6xl"
              />
            </div>
            
            {!query.trim() && (
              <div className="mt-10">
                <p className="text-xs font-bold tracking-[0.2em] text-zirah-graphite uppercase">Quick Links</p>
                <div className="mt-6 flex flex-col gap-4">
                  <Link href="/collections?category=tops" onClick={closeSearch} className="font-primary text-3xl text-zirah-ink transition-colors hover:text-zirah-graphite">Tops</Link>
                  <Link href="/collections?category=bottoms" onClick={closeSearch} className="font-primary text-3xl text-zirah-ink transition-colors hover:text-zirah-graphite">Bottoms</Link>
                  <Link href="/collections?category=sets" onClick={closeSearch} className="font-primary text-3xl text-zirah-ink transition-colors hover:text-zirah-graphite">Sets</Link>
                  <Link href="/collections?filter=new" onClick={closeSearch} className="font-primary text-3xl text-zirah-ink transition-colors hover:text-zirah-graphite">New Arrivals</Link>
                </div>
              </div>
            )}

            {query.trim() ? (
              <div className="mt-10 h-full overflow-auto pb-20">
                {matches.length ? (
                  <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-5">
                    {matches.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/products/${item.id}`}
                          onClick={closeSearch}
                          className="group block"
                        >
                          <span className="relative block aspect-[3/4] overflow-hidden bg-zirah-stone-light">
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 640px) 50vw, 25vw"
                            />
                          </span>
                          <span className="mt-4 block">
                            <span className="block truncate text-sm font-semibold tracking-wide text-zirah-ink">
                              {item.name}
                            </span>
                            <span className="mt-1 block text-xs text-zirah-graphite">
                              {formatPrice(shopShowPrice(item))}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-zirah-graphite">No products found for &quot;{query}&quot;.</p>
                )}
              </div>
            ) : null}
          </form>
        </div>
      ) : null}

      {menuOpen ? (
        <div className="border-t border-zirah-stone-light bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-zirah-charcoal transition hover:bg-zirah-stone-light hover:text-zirah-black"
            >
              About Us
            </Link>
            <Link
              href="/collections?filter=sale"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-zirah-black transition hover:bg-zirah-stone-light"
            >
              Sale
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
