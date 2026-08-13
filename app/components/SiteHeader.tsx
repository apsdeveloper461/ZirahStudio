"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import CategoriesMegaMenu from "./CategoriesMegaMenu";
import ShopMegaMenu from "./ShopMegaMenu";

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
  const searchParams = useSearchParams();
  const shopActive =
    pathname === "/collections" || pathname.startsWith("/products");
  const hasShopFilter = Boolean(searchParams.get("filter"));
  const categoriesActive =
    pathname === "/categories" ||
    (shopActive && !hasShopFilter && Boolean(searchParams.get("category")));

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
        href="/our-story"
        className={
          pathname === "/our-story"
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
  const [menuOpen, setMenuOpen] = useState(false);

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

          <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
            <Image
              src="/female_bazaar_logo_header.png"
              alt="FemaleBazaar"
              width={220}
              height={110}
              className="h-11 w-auto object-contain sm:h-14 lg:h-16"
              priority
            />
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
            className="transition hover:text-fb-pink"
          >
            <IconSearch />
          </button>
          <button
            type="button"
            aria-label="Account"
            className="hidden transition hover:text-fb-pink sm:inline-flex"
          >
            <IconUser />
          </button>
          <button
            type="button"
            aria-label="Wishlist"
            className="relative transition hover:text-fb-pink"
          >
            <IconHeart />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-fb-pink px-1 text-[10px] font-semibold text-white">
              0
            </span>
          </button>
          <button
            type="button"
            aria-label="Cart"
            className="relative transition hover:text-fb-pink"
          >
            <IconBag />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-fb-pink px-1 text-[10px] font-semibold text-white">
              0
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-fb-line bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="/our-story"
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
