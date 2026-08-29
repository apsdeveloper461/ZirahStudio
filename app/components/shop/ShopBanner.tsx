"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCategoryMenu } from "../../lib/useCategoryMenu";
import { shopFilters } from "../../data/shopFilters";

const WAVE_PATH =
  "M0.02 0.08 C0.10 0.00 0.18 0.10 0.26 0.03 C0.34 -0.01 0.42 0.08 0.50 0.02 C0.58 -0.01 0.66 0.08 0.74 0.03 C0.82 0.00 0.90 0.08 0.97 0.10 C1.01 0.18 0.95 0.26 0.99 0.34 C1.02 0.42 0.95 0.50 0.99 0.58 C1.02 0.66 0.95 0.74 0.98 0.82 C0.95 0.92 0.86 0.91 0.78 0.97 C0.70 1.02 0.60 0.94 0.52 0.98 C0.44 1.02 0.36 0.93 0.28 0.98 C0.20 1.02 0.10 0.94 0.04 0.88 C0.00 0.80 0.06 0.72 0.01 0.64 C-0.02 0.56 0.06 0.48 0.01 0.40 C-0.02 0.32 0.06 0.24 0.02 0.16 C0.00 0.12 0.00 0.12 0.02 0.08 Z";

export default function ShopBanner() {
  const { items: categoryMenu } = useCategoryMenu();
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category");
  const subSlug = searchParams.get("sub");
  const filterSlug = searchParams.get("filter");
  const searchQuery = searchParams.get("q")?.trim() || "";

  const category = categoryMenu.find((item) => item.slug === categorySlug);
  const sub = category?.subs.find((item) => item.slug === subSlug);
  const shopFilter = shopFilters.find((item) => item.slug === filterSlug);

  const title =
    searchQuery
      ? `Search “${searchQuery}”`
      : shopFilter?.name || sub?.name || category?.name || "Shop Collection";
  const subtitle =
    searchQuery
      ? "Products matching your search."
      : shopFilter?.blurb ||
    (sub?.name
      ? `Soft picks in ${category?.name ?? "our"} ${sub.name.toLowerCase()}.`
      : category
        ? category.blurb
        : "Find the perfect fit for every you.");

  return (
    <section className="border-b border-fb-line bg-fb-pink-wash">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-3 sm:gap-8 sm:px-6 sm:py-4 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-5">
        <div className="min-w-0">
          <nav className="flex flex-wrap items-center gap-x-1 text-[11px] text-fb-mute sm:text-xs">
            <Link href="/" className="hover:text-fb-pink">
              Home
            </Link>
            <span className="mx-1">›</span>
            <Link href="/collections" className="hover:text-fb-pink">
              Shop
            </Link>
            {shopFilter && (
              <>
                <span className="mx-1">›</span>
                <span className="text-fb-ink">{shopFilter.name}</span>
              </>
            )}
            {!shopFilter && category && (
              <>
                <span className="mx-1">›</span>
                <Link
                  href={`/collections?category=${category.slug}`}
                  className="hover:text-fb-pink"
                >
                  {category.name}
                </Link>
              </>
            )}
            {!shopFilter && sub && (
              <>
                <span className="mx-1">›</span>
                <span className="text-fb-ink">{sub.name}</span>
              </>
            )}
          </nav>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] leading-tight font-medium tracking-tight text-fb-ink sm:mt-3 sm:text-5xl">
            {title}{" "}
            <span className="text-fb-pink" aria-hidden>
              ♥
            </span>
          </h1>
          <p className="mt-2 max-w-md text-sm text-fb-mute sm:mt-3 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="relative mx-auto hidden w-full max-w-xl lg:block lg:max-w-none">
          <div className="pointer-events-none absolute top-4 right-6 h-28 w-28 rounded-full bg-fb-pink/20 blur-3xl sm:h-40 sm:w-40" />

          <div className="relative mx-auto h-72 w-full sm:h-96 lg:h-[28rem]">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full text-fb-pink/30"
              viewBox="0 0 1 1"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <clipPath id="fb-wavy-banner" clipPathUnits="objectBoundingBox">
                  <path d={WAVE_PATH} />
                </clipPath>
              </defs>
              <path d={WAVE_PATH} fill="currentColor" />
            </svg>

            <div className="absolute inset-[5px] overflow-hidden shadow-[0_18px_40px_rgba(234,0,102,0.22)] sm:inset-[6px] [clip-path:url(#fb-wavy-banner)]">
              <Image
                src={category?.banner || "/home/product-set-1.png"}
                alt={title}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 90vw, 560px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#ea0066]/15 via-transparent to-white/10" />
            </div>

            <svg
              className="pointer-events-none absolute inset-[5px] h-[calc(100%-10px)] w-[calc(100%-10px)] text-fb-pink sm:inset-[6px] sm:h-[calc(100%-12px)] sm:w-[calc(100%-12px)]"
              viewBox="0 0 1 1"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d={WAVE_PATH}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.012"
              />
            </svg>

            <span className="absolute top-1 left-2 text-base text-fb-pink sm:top-2 sm:left-3 sm:text-xl" aria-hidden>
              ♥
            </span>
            <span className="absolute right-3 bottom-4 text-sm text-fb-pink/80 sm:right-5 sm:bottom-6" aria-hidden>
              ✦
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
