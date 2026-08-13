"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categoryMenu } from "../../data/categories";
import { shopFilters } from "../../data/shopFilters";

export default function ShopBanner() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category");
  const subSlug = searchParams.get("sub");
  const filterSlug = searchParams.get("filter");

  const category = categoryMenu.find((item) => item.slug === categorySlug);
  const sub = category?.subs.find((item) => item.slug === subSlug);
  const shopFilter = shopFilters.find((item) => item.slug === filterSlug);

  const title =
    shopFilter?.name || sub?.name || category?.name || "Shop Collection";
  const subtitle =
    shopFilter?.blurb ||
    (sub?.name
      ? `Soft picks in ${category?.name ?? "our"} ${sub.name.toLowerCase()}.`
      : category
        ? category.blurb
        : "Find the perfect fit for every you.");

  return (
    <section className="border-b border-fb-line bg-fb-pink-wash">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-7 sm:gap-8 sm:px-6 sm:py-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-12">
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

        <div className="relative mx-auto h-32 w-full overflow-hidden rounded-xl sm:h-40 sm:max-w-sm sm:rounded-2xl lg:h-48">
          <Image
            src={category?.image || "/home/product-set-1.png"}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 400px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
