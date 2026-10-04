"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCategoryMenu } from "../../lib/useCategoryMenu";
import { shopFilters } from "../../data/shopFilters";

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

  const title = searchQuery
    ? `Search “${searchQuery}”`
    : shopFilter?.name || sub?.name || category?.name || "Shop Collection";
  const subtitle = searchQuery
    ? "Products matching your search."
    : shopFilter?.blurb ||
      (sub?.name
        ? `Soft picks in ${category?.name ?? "our"} ${sub.name.toLowerCase()}.`
        : category
          ? category.blurb
          : "Find the perfect fit for every you.");
  const imageSrc = category?.banner || category?.image || "/home/hero-slide-2.png";
  const imageLabel = shopFilter?.name || sub?.name || category?.name || "Shop";

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff7fa_0%,#ffe8f1_45%,#fff0f5_100%)]">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-14">
        <div className="relative z-10 min-w-0">
          <nav className="flex flex-wrap items-center gap-x-1 text-[11px] text-zirah-graphite sm:text-xs">
            <Link href="/" className="hover:text-zirah-black">
              Home
            </Link>
            <span className="mx-1">›</span>
            <Link href="/collections" className="hover:text-zirah-black">
              Shop
            </Link>
            {shopFilter && (
              <>
                <span className="mx-1">›</span>
                <span className="text-zirah-ink">{shopFilter.name}</span>
              </>
            )}
            {!shopFilter && category && (
              <>
                <span className="mx-1">›</span>
                <Link
                  href={`/collections?category=${category.slug}`}
                  className="hover:text-zirah-black"
                >
                  {category.name}
                </Link>
              </>
            )}
            {!shopFilter && sub && (
              <>
                <span className="mx-1">›</span>
                <span className="text-zirah-ink">{sub.name}</span>
              </>
            )}
          </nav>
          <h1 className="mt-3 font-primary text-[2rem] leading-[1.12] font-medium tracking-tight text-zirah-ink sm:mt-4 sm:text-5xl">
            {title}{" "}
            <span className="text-zirah-black italic" aria-hidden>
              ♥
            </span>
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zirah-graphite sm:mt-4 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="relative mx-auto hidden w-full max-w-md lg:block lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] bg-zirah-black/10 blur-2xl sm:-inset-4" />
          <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(234,0,102,0.18)] sm:rounded-[1.5rem]">
            <div className="relative aspect-[5/4] w-full bg-zirah-stone-light lg:aspect-[4/3]">
              <Image
                src={imageSrc}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 45vw"
                priority
              />
            </div>
            <span className="absolute top-3 left-3 z-10 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-zirah-black uppercase shadow-sm sm:top-4 sm:left-4 sm:text-xs">
              {imageLabel}
            </span>
          </div>
        </div>
      </div>

      <svg
        className="zirah-hero-wave"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M0,40 C240,80 480,0 720,30 C960,60 1200,80 1440,30 L1440,80 L0,80 Z"
        />
      </svg>
    </section>
  );
}
