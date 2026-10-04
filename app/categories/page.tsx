import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categoryHref, fetchPublicCategories, toMenuTree } from "../lib/categories";
import { shopFilters } from "../data/shopFilters";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Explore the collections currently available from ZIRAH STUDIO.",
};

const values = [
  { title: "Premium Quality", text: "Finest fabric for you." },
  { title: "Secure Shopping", text: "100% safe & secure." },
  { title: "Premium Packaging", text: "Quality & safe delivery." },
  { title: "Easy Returns", text: "Hassle-free returns." },
  { title: "Support 24/7", text: "We're here to help." },
];

const categoryIcons: Record<string, string> = {
  tops: "♡",
  bottoms: "✿",
  sets: "✦",
  accessories: "◎",
};

const collectionIcons: Record<string, string> = {
  new: "✦",
  "best-sellers": "★",
  sale: "%",
  all: "◎",
};

export default async function CategoriesPage() {
  const categoryMenu = toMenuTree(await fetchPublicCategories());
  return (
    <main className="flex-1 bg-white">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff7fa_0%,#ffe8f1_45%,#fff0f5_100%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-14">
          <div className="relative z-10 min-w-0">
            <nav className="flex flex-wrap items-center gap-x-1 text-[11px] text-zirah-graphite sm:text-xs">
              <Link href="/" className="hover:text-zirah-black">
                Home
              </Link>
              <span className="mx-1">›</span>
              <span className="text-zirah-ink">Categories</span>
            </nav>
            <h1 className="mt-3 font-primary text-[2rem] leading-[1.12] font-medium tracking-tight text-zirah-ink sm:mt-4 sm:text-5xl">
              Categories{" "}
              <span className="text-zirah-black italic" aria-hidden>
                ♥
              </span>
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zirah-graphite sm:mt-4 sm:text-base">
              Browse the collections currently available from ZIRAH STUDIO.
            </p>
          </div>

          <div className="relative mx-auto hidden w-full max-w-md lg:block lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2rem] bg-zirah-black/10 blur-2xl sm:-inset-4" />
            <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(234,0,102,0.18)] sm:rounded-[1.5rem]">
              <div className="relative aspect-[5/4] w-full bg-zirah-stone-light lg:aspect-[4/3]">
                <Image
                  src="/home/hero-slide-2.png"
                  alt="ZIRAH STUDIO collection"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
              </div>
              <span className="absolute top-3 left-3 z-10 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-zirah-black uppercase shadow-sm sm:top-4 sm:left-4 sm:text-xs">
                Categories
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

      <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
          {categoryMenu.length === 0 ? (
            <p className="col-span-full text-center text-sm text-zirah-graphite">
              No categories yet. They will appear here after admin adds them.
            </p>
          ) : (
            categoryMenu.map((category) => (
            <article
              key={category.slug}
              className="flex flex-col rounded-2xl border border-zirah-black/15 bg-white p-3 text-center shadow-[0_10px_30px_rgba(234,0,102,0.06)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(234,0,102,0.12)] sm:rounded-3xl sm:p-5"
            >
              <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-zirah-stone-light text-base text-zirah-black sm:h-11 sm:w-11 sm:text-lg">
                {categoryIcons[category.slug] || "♡"}
              </div>

              <div className="relative mx-auto mt-3 flex h-28 w-full max-w-[140px] items-center justify-center sm:mt-4 sm:h-40 sm:max-w-[180px]">
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 140px, 180px"
                  />
                ) : (
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-zirah-stone-light text-3xl font-bold text-zirah-black">
                    {category.name.slice(0, 1)}
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-primary text-lg text-zirah-ink sm:mt-5 sm:text-2xl">
                {category.name}
              </h2>
              <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-xs text-zirah-graphite sm:mt-2 sm:min-h-[40px] sm:text-sm">
                {category.description}
              </p>

              <Link
                href={categoryHref(category.slug)}
                className="mt-3 inline-flex h-10 items-center justify-center rounded-md bg-zirah-black px-3 text-[10px] font-bold tracking-[0.1em] text-white uppercase transition hover:bg-zirah-black sm:mt-5 sm:h-11 sm:px-4 sm:text-xs sm:tracking-[0.12em]"
              >
                {category.cta} →
              </Link>
            </article>
            ))
          )}
        </div>
      </section>

      <section className="px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8 lg:pb-16">
        <div className="mx-auto mb-4 text-center sm:mb-6">
          <p className="text-[11px] font-bold tracking-[0.22em] text-zirah-black uppercase sm:text-xs">
            Special collections
          </p>
          <h2 className="mt-1 font-primary text-2xl text-zirah-ink sm:text-3xl">
            Shop by vibe
          </h2>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {shopFilters.map((item) => (
            <article
              key={item.slug}
              className="relative rounded-xl border border-zirah-stone-light bg-zirah-stone-light/50 px-3 py-5 text-center transition hover:border-zirah-black/30 hover:bg-zirah-stone-light sm:rounded-2xl sm:px-5 sm:py-7"
            >
              {item.badge === "NEW" && (
                <span className="absolute top-2 left-0 rounded-r-full bg-zirah-black px-2 py-0.5 text-[9px] font-bold tracking-wide text-white uppercase shadow-sm sm:top-3 sm:px-3 sm:py-1 sm:text-[10px]">
                  New
                </span>
              )}

              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-zirah-black/25 bg-white text-zirah-black sm:h-12 sm:w-12">
                {collectionIcons[item.slug]}
              </div>
              <h3 className="mt-3 font-primary text-base text-zirah-ink sm:mt-4 sm:text-xl">
                {item.name}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-zirah-graphite sm:mt-2 sm:text-sm">
                {item.blurb}
              </p>
              <Link
                href={item.href}
                className="mt-3 inline-flex text-[10px] font-bold tracking-[0.12em] text-zirah-black uppercase hover:underline sm:mt-4 sm:text-xs sm:tracking-[0.14em]"
              >
                Explore now →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-zirah-stone-light px-4 py-6 sm:rounded-3xl sm:px-8 sm:py-8">
          <div className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between lg:gap-6">
            <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 lg:text-left">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-zirah-black text-center text-[10px] font-bold leading-tight tracking-wide text-white uppercase shadow-md sm:h-16 sm:w-16 sm:text-[11px]">
                10%
                <br />
                Off
              </span>
              <div>
                <h2 className="font-primary text-xl text-zirah-ink sm:text-3xl">
                  Get 10% Off Your First Order
                </h2>
                <p className="mt-1 max-w-md text-sm text-zirah-graphite">
                  Join our newsletter and never miss deals, new arrivals and
                  style updates.
                </p>
              </div>
            </div>

            <form className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="h-11 flex-1 rounded-md border border-zirah-stone-light bg-white px-4 text-sm text-zirah-ink outline-none focus:border-zirah-black sm:h-12"
              />
              <button
                type="submit"
                className="h-11 rounded-md bg-zirah-black px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-zirah-black sm:h-12"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="border-y border-zirah-stone-light bg-white py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-3 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
            {values.map((item) => (
              <div
                key={item.title}
                className="w-[42%] shrink-0 text-center sm:w-auto sm:shrink"
              >
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-zirah-stone-light text-zirah-black">
                  ✦
                </div>
                <h3 className="text-[11px] font-bold tracking-[0.12em] text-zirah-ink uppercase sm:text-xs">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-zirah-graphite">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
