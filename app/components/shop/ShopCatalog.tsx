"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  allColors,
  allFeatures,
  allSizes,
  categoryCounts,
  products,
  type Product,
} from "../../data/products";

const PAGE_SIZE = 9;

const slugToCategory: Record<string, string> = {
  bras: "Bras",
  panties: "Panties",
  "lingerie-sets": "Lingerie Sets",
  shapewear: "Shapewear",
  "sports-bras": "Sports Bras",
  sleepwear: "Sleepwear",
};

const subToFeature: Record<string, string> = {
  "padded-bras": "Padded",
  "lace-bras": "Lace",
  "wireless-bras": "Wireless",
  seamless: "Seamless",
  "lace-panties": "Lace",
  "lace-sets": "Lace",
  "everyday-sets": "Padded",
};

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

type FilterPanelProps = {
  selectedCategories: string[];
  selectedSizes: string[];
  selectedColors: string[];
  selectedFeatures: string[];
  maxPrice: number;
  setSelectedCategories: (v: string[]) => void;
  setSelectedSizes: (v: string[]) => void;
  setSelectedColors: (v: string[]) => void;
  setSelectedFeatures: (v: string[]) => void;
  setMaxPrice: (v: number) => void;
  setPage: (v: number) => void;
  clearFilters: () => void;
  onApply?: () => void;
};

function FilterPanel({
  selectedCategories,
  selectedSizes,
  selectedColors,
  selectedFeatures,
  maxPrice,
  setSelectedCategories,
  setSelectedSizes,
  setSelectedColors,
  setSelectedFeatures,
  setMaxPrice,
  setPage,
  clearFilters,
  onApply,
}: FilterPanelProps) {
  function toggle(
    list: string[],
    value: string,
    setter: (v: string[]) => void,
  ) {
    setter(
      list.includes(value) ? list.filter((item) => item !== value) : [...list, value],
    );
    setPage(1);
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-bold tracking-[0.14em] text-fb-ink uppercase">
          Filter by
        </h2>
        <button
          type="button"
          onClick={clearFilters}
          className="text-xs font-medium text-fb-pink hover:underline"
        >
          Clear
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="mb-3 text-xs font-bold tracking-[0.12em] text-fb-ink uppercase">
            Category
          </h3>
          <ul className="space-y-2">
            {categoryCounts.map((cat) => (
              <li key={cat.name}>
                <label className="flex cursor-pointer items-center justify-between gap-2 text-sm text-fb-charcoal">
                  <span className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.name)}
                      onChange={() =>
                        toggle(
                          selectedCategories,
                          cat.name,
                          setSelectedCategories,
                        )
                      }
                      className="accent-fb-pink"
                    />
                    {cat.name}
                  </span>
                  <span className="text-xs text-fb-mute">({cat.count})</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold tracking-[0.12em] text-fb-ink uppercase">
            Size
          </h3>
          <div className="flex flex-wrap gap-2">
            {allSizes.map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggle(selectedSizes, size, setSelectedSizes)}
                  className={
                    active
                      ? "min-w-10 rounded-md bg-fb-pink px-2 py-1.5 text-xs font-semibold text-white"
                      : "min-w-10 rounded-md border border-fb-line bg-white px-2 py-1.5 text-xs font-semibold text-fb-ink hover:border-fb-pink"
                  }
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold tracking-[0.12em] text-fb-ink uppercase">
            Color
          </h3>
          <div className="flex flex-wrap gap-2">
            {allColors.map((color) => {
              const active = selectedColors.includes(color.value);
              return (
                <button
                  key={color.name}
                  type="button"
                  aria-label={color.name}
                  onClick={() =>
                    toggle(selectedColors, color.value, setSelectedColors)
                  }
                  className={`h-7 w-7 rounded-full border ${
                    active ? "border-fb-pink ring-2 ring-fb-pink/40" : "border-fb-line"
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold tracking-[0.12em] text-fb-ink uppercase">
            Price
          </h3>
          <input
            type="range"
            min={500}
            max={5000}
            step={100}
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(Number(e.target.value));
              setPage(1);
            }}
            className="w-full accent-fb-pink"
          />
          <div className="mt-2 flex justify-between text-xs text-fb-mute">
            <span>PKR 500</span>
            <span>Up to {formatPrice(maxPrice)}</span>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold tracking-[0.12em] text-fb-ink uppercase">
            Features
          </h3>
          <ul className="space-y-2">
            {allFeatures.map((feature) => (
              <li key={feature}>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-fb-charcoal">
                  <input
                    type="checkbox"
                    checked={selectedFeatures.includes(feature)}
                    onChange={() =>
                      toggle(selectedFeatures, feature, setSelectedFeatures)
                    }
                    className="accent-fb-pink"
                  />
                  {feature}
                </label>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={onApply}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-fb-pink py-3 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep"
        >
          {onApply ? "Show results" : "Filter products"}
        </button>
      </div>
    </div>
  );
}

export default function ShopCatalog() {
  const searchParams = useSearchParams();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shopFilter, setShopFilter] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const categorySlug = searchParams.get("category");
    const subSlug = searchParams.get("sub");
    const filter = searchParams.get("filter");
    const categoryName = categorySlug ? slugToCategory[categorySlug] : null;

    setShopFilter(filter);

    if (categoryName) {
      setSelectedCategories([categoryName]);
    } else if (!categorySlug) {
      setSelectedCategories([]);
    }

    if (subSlug && subToFeature[subSlug]) {
      setSelectedFeatures([subToFeature[subSlug]]);
    } else {
      setSelectedFeatures([]);
    }

    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    if (!filtersOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [filtersOpen]);

  const filtered = useMemo(() => {
    let list: Product[] = [...products];

    if (shopFilter === "new") {
      list = list.filter((p) => p.isNew);
    } else if (shopFilter === "best-sellers") {
      list = list.filter((p) => p.isBestSeller);
    } else if (shopFilter === "sale") {
      list = list.filter((p) => p.onSale);
    }

    if (selectedCategories.length) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedSizes.length) {
      list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }
    if (selectedColors.length) {
      list = list.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.value)),
      );
    }
    if (selectedFeatures.length) {
      list = list.filter((p) =>
        selectedFeatures.every((f) => p.features.includes(f)),
      );
    }
    list = list.filter((p) => p.price <= maxPrice);

    if (sortBy === "price-low") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") list.sort((a, b) => b.price - a.price);
    if (sortBy === "newest")
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    return list;
  }, [
    shopFilter,
    selectedCategories,
    selectedSizes,
    selectedColors,
    selectedFeatures,
    maxPrice,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    selectedFeatures.length +
    (maxPrice < 5000 ? 1 : 0);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  function clearFilters() {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedFeatures([]);
    setMaxPrice(5000);
    setPage(1);
  }

  const filterProps: FilterPanelProps = {
    selectedCategories,
    selectedSizes,
    selectedColors,
    selectedFeatures,
    maxPrice,
    setSelectedCategories,
    setSelectedSizes,
    setSelectedColors,
    setSelectedFeatures,
    setMaxPrice,
    setPage,
    clearFilters,
  };

  return (
    <section className="bg-white px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[260px_1fr] lg:gap-8">
        <aside className="hidden h-fit rounded-2xl border border-fb-line bg-fb-pink-mist/40 p-5 lg:block">
          <FilterPanel {...filterProps} />
        </aside>

        <div>
          <div className="mb-4 flex flex-col gap-3 rounded-xl border border-fb-line bg-fb-pink-mist/30 p-3 sm:mb-5 sm:px-4 sm:py-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-fb-mute sm:text-sm">
                Showing{" "}
                <span className="font-semibold text-fb-ink">
                  {filtered.length === 0
                    ? 0
                    : (currentPage - 1) * PAGE_SIZE + 1}
                  –{Math.min(currentPage * PAGE_SIZE, filtered.length)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-fb-ink">
                  {filtered.length}
                </span>
              </p>

              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-fb-line bg-white px-3 py-2 text-xs font-semibold text-fb-ink lg:hidden"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M4 6h16M7 12h10M10 18h4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                Filters
                {activeFilterCount > 0 ? (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-fb-pink px-1 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                ) : null}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="flex min-w-0 flex-1 items-center gap-2 text-xs text-fb-mute sm:text-sm">
                <span className="shrink-0">Sort</span>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  className="h-9 w-full min-w-0 rounded-md border border-fb-line bg-white px-2 text-xs text-fb-ink outline-none sm:text-sm"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </label>

              <div className="flex shrink-0 overflow-hidden rounded-md border border-fb-line">
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setView("grid")}
                  className={`px-2.5 py-2 text-xs ${
                    view === "grid"
                      ? "bg-fb-pink text-white"
                      : "bg-white text-fb-ink"
                  }`}
                >
                  ▦
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setView("list")}
                  className={`hidden px-2.5 py-2 text-xs sm:inline-flex ${
                    view === "list"
                      ? "bg-fb-pink text-white"
                      : "bg-white text-fb-ink"
                  }`}
                >
                  ☰
                </button>
              </div>
            </div>
          </div>

          {pageItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-fb-line px-4 py-16 text-center text-sm text-fb-mute sm:py-20">
              No products match your filters.
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3"
                  : "grid gap-3 sm:gap-4"
              }
            >
              {pageItems.map((product) => (
                <article
                  key={product.id}
                  className={
                    view === "grid"
                      ? "group overflow-hidden rounded-xl border border-fb-line bg-white shadow-sm transition hover:shadow-md sm:rounded-2xl"
                      : "group grid overflow-hidden rounded-xl border border-fb-line bg-white shadow-sm transition hover:shadow-md sm:grid-cols-[180px_1fr] sm:rounded-2xl"
                  }
                >
                  <div
                    className={
                      view === "grid"
                        ? "relative aspect-[4/5] bg-fb-cream"
                        : "relative aspect-[4/5] bg-fb-cream sm:aspect-auto sm:min-h-[180px]"
                    }
                  >
                    <Link
                      href={`/products/${product.id}`}
                      className="absolute inset-0"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      />
                    </Link>
                    {(product.onSale || product.isNew) && (
                      <span className="pointer-events-none absolute top-2 left-2 rounded bg-fb-pink px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-white uppercase sm:top-3 sm:left-3 sm:px-2 sm:py-1 sm:text-[10px]">
                        {product.onSale ? "Sale" : "New"}
                      </span>
                    )}
                    <button
                      type="button"
                      aria-label="Wishlist"
                      className="absolute top-2 right-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm text-fb-pink shadow-sm sm:top-3 sm:right-3 sm:h-8 sm:w-8"
                    >
                      ♥
                    </button>
                    <button
                      type="button"
                      aria-label="Add to cart"
                      className="absolute right-2 bottom-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-fb-pink text-white shadow-md transition hover:bg-fb-pink-deep sm:right-3 sm:bottom-3 sm:h-10 sm:w-10"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
                    </button>
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="block p-2.5 sm:p-4"
                  >
                    <h3 className="line-clamp-2 text-xs font-semibold text-fb-ink sm:text-sm">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-[10px] text-fb-pink sm:text-xs">
                      {"★".repeat(product.rating)}
                      {"☆".repeat(5 - product.rating)}{" "}
                      <span className="text-fb-mute">({product.reviews})</span>
                    </p>
                    <p className="mt-1.5 text-xs font-bold text-fb-ink sm:mt-2 sm:text-sm">
                      {product.onSale && product.salePrice ? (
                        <>
                          <span className="text-fb-pink">
                            {formatPrice(product.salePrice)}
                          </span>{" "}
                          <span className="text-[10px] font-medium text-fb-mute line-through sm:text-xs">
                            {formatPrice(product.price)}
                          </span>
                        </>
                      ) : (
                        formatPrice(product.price)
                      )}
                    </p>
                    <div className="mt-1.5 flex gap-1 sm:mt-2 sm:gap-1.5">
                      {product.colors.map((color) => (
                        <span
                          key={`${product.id}-${color.value}`}
                          className="h-3 w-3 rounded-full border border-fb-line sm:h-3.5 sm:w-3.5"
                          style={{ backgroundColor: color.value }}
                        />
                      ))}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:mt-8 sm:gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={
                  num === currentPage
                    ? "flex h-9 min-w-9 items-center justify-center rounded-md bg-fb-pink px-2 text-sm font-semibold text-white"
                    : "flex h-9 min-w-9 items-center justify-center rounded-md border border-fb-line bg-white px-2 text-sm text-fb-ink hover:border-fb-pink hover:text-fb-pink"
                }
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtersOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            className="absolute inset-0 bg-black/40"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <div className="mx-auto h-1 w-10 rounded-full bg-fb-line" />
            </div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-fb-ink">Filters</p>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="rounded-full px-2 py-1 text-sm text-fb-mute hover:text-fb-pink"
              >
                Close
              </button>
            </div>
            <FilterPanel
              {...filterProps}
              onApply={() => setFiltersOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
