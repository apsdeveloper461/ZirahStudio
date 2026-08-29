"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCategoryMenu } from "../../lib/useCategoryMenu";
import { fetchPublicProducts } from "../../lib/products";
import type { Product } from "../../data/products";
import { useShop } from "../../lib/ShopProvider";
import { pushRoute } from "../../lib/route-progress";
import ProductPrice from "../product/ProductPrice";
import WishlistHeart from "./WishlistHeart";

const PAGE_SIZE = 10;

type FilterPanelProps = {
  categoryCounts: { name: string; count: number }[];
  allSizes: string[];
  allColors: { name: string; value: string }[];
  allFeatures: string[];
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

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

function starCount(rating: number) {
  return Math.max(0, Math.min(5, Math.round(rating || 0)));
}

function defaultBuyOptions(product: Product) {
  const size =
    [product.sizeBands?.[0] || "", product.sizeLetters?.[0] || ""]
      .filter(Boolean)
      .join("") ||
    product.sizes[0] ||
    "";
  return { size, color: product.colors[0]?.name || "" };
}

function FilterPanel({
  categoryCounts,
  allSizes,
  allColors,
  allFeatures,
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

        {selectedCategories.length && allSizes.length ? (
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
        ) : null}

        {selectedCategories.length && allColors.length ? (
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
        ) : null}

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
  const { items: categoryMenu } = useCategoryMenu();
  const router = useRouter();
  const { toggleCart, buyNowItem, isInCart } = useShop();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shopFilter, setShopFilter] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchPublicProducts()
      .then((items) => {
        if (!cancelled) setProducts(items);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const categorySlug = searchParams.get("category");
    const subSlug = searchParams.get("sub");
    const filter = searchParams.get("filter");
    const parent = categoryMenu.find((item) => item.slug === categorySlug);
    const sub = parent?.subs.find((item) => item.slug === subSlug);

    setShopFilter(filter);

    if (sub) {
      setSelectedCategories([sub.name]);
    } else if (parent) {
      setSelectedCategories([parent.name]);
    } else if (!categorySlug) {
      setSelectedCategories([]);
    }

    setVisibleCount(PAGE_SIZE);
  }, [searchParams, categoryMenu]);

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
      list = list.filter(
        (p) =>
          selectedCategories.includes(p.category) ||
          (p.parentCategory && selectedCategories.includes(p.parentCategory)),
      );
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

    const q = (searchParams.get("q") || "").trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.parentCategory || "").toLowerCase().includes(q),
      );
    }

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
    products,
    searchParams,
  ]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of products) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return [...counts.entries()].map(([name, count]) => ({ name, count }));
  }, [products]);

  const categoryProducts = useMemo(() => {
    if (!selectedCategories.length) return [];
    return products.filter(
      (item) =>
        selectedCategories.includes(item.category) ||
        (item.parentCategory && selectedCategories.includes(item.parentCategory)),
    );
  }, [products, selectedCategories]);

  const allSizes = useMemo(
    () => [...new Set(categoryProducts.flatMap((item) => item.sizes))],
    [categoryProducts],
  );
  const allColors = useMemo(() => {
    const map = new Map<string, { name: string; value: string }>();
    for (const product of categoryProducts) {
      for (const color of product.colors) map.set(color.value, color);
    }
    return [...map.values()];
  }, [categoryProducts]);
  const allFeatures = useMemo(
    () => [...new Set(products.flatMap((item) => item.features))],
    [products],
  );

  useEffect(() => {
    setSelectedSizes((list) => {
      const next = list.filter((size) => allSizes.includes(size));
      return next.length === list.length ? list : next;
    });
    setSelectedColors((list) => {
      const next = list.filter((color) =>
        allColors.some((item) => item.value === color),
      );
      return next.length === list.length ? list : next;
    });
  }, [allSizes, allColors]);

  const activeFilterCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    selectedFeatures.length +
    (maxPrice < 5000 ? 1 : 0);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    shopFilter,
    selectedCategories,
    selectedSizes,
    selectedColors,
    selectedFeatures,
    maxPrice,
    sortBy,
  ]);

  useEffect(() => {
    if (loading || !hasMore) return;
    const node = sentinelRef.current;
    if (!node) return;

    let batchUsed = false;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = sentinelRef.current;
        if (!el) return;
        const nearBottom = el.getBoundingClientRect().top < window.innerHeight + 40;
        if (nearBottom && !batchUsed) {
          batchUsed = true;
          setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length));
        } else if (!nearBottom) {
          batchUsed = false;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [loading, hasMore, filtered.length]);

  function clearFilters() {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedFeatures([]);
    setMaxPrice(5000);
    setVisibleCount(PAGE_SIZE);
  }

  const filterProps: FilterPanelProps = {
    categoryCounts,
    allSizes,
    allColors,
    allFeatures,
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
    setPage: () => setVisibleCount(PAGE_SIZE),
    clearFilters,
  };

  return (
    <section className="bg-white px-3 py-3 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[260px_1fr] lg:gap-8">
        <aside className="hidden h-fit rounded-2xl border border-fb-line bg-fb-pink-mist/40 p-5 lg:block">
          <FilterPanel {...filterProps} />
        </aside>

        <div>
          <div className="mb-2 flex flex-col gap-1.5 rounded-lg border border-fb-line bg-fb-pink-mist/30 p-2 sm:mb-5 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3">
            <div className="flex items-center justify-between gap-1.5">
              <p className="min-w-0 truncate text-[10px] text-fb-mute sm:text-sm">
                {loading ? (
                  "Loading products..."
                ) : (
                  <>
                    Showing{" "}
                    <span className="font-semibold text-fb-ink">
                      {filtered.length === 0 ? 0 : 1}–{visibleItems.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-fb-ink">
                      {filtered.length}
                    </span>
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="inline-flex h-7 items-center gap-1 rounded border border-fb-line bg-white px-2 text-[10px] font-semibold text-fb-ink lg:hidden sm:h-9 sm:gap-1.5 sm:rounded-md sm:px-3 sm:text-xs"
              >
                <svg className="h-3 w-3 sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M4 6h16M7 12h10M10 18h4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                Filters
                {activeFilterCount > 0 ? (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-fb-pink px-1 text-[9px] text-white sm:h-5 sm:min-w-5 sm:text-[10px]">
                    {activeFilterCount}
                  </span>
                ) : null}
              </button>
            </div>

            <div className="flex items-center justify-between gap-1.5 sm:gap-2">
              <label className="flex min-w-0 flex-1 items-center gap-1.5 text-[10px] text-fb-mute sm:gap-2 sm:text-sm">
                <span className="shrink-0">Sort</span>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="h-7 w-full min-w-0 rounded border border-fb-line bg-white px-1.5 text-[10px] text-fb-ink outline-none sm:h-9 sm:rounded-md sm:px-2 sm:text-sm"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </label>

              <div className="hidden shrink-0 overflow-hidden rounded-md border border-fb-line sm:flex">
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
                  className={`px-2.5 py-2 text-xs ${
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

          {loading ? (
            <div>
              <div className="mb-4 flex items-center justify-center gap-2 py-2 text-sm text-fb-pink">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-fb-pink border-t-transparent" />
                Loading products...
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-lg border border-fb-line bg-white sm:rounded-xl"
                  >
                    <div className="aspect-[3/4] animate-pulse bg-fb-cream" />
                    <div className="space-y-2 p-2 sm:p-2.5">
                      <div className="h-3 w-4/5 animate-pulse rounded bg-fb-line" />
                      <div className="h-3 w-2/5 animate-pulse rounded bg-fb-line" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : visibleItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-fb-line px-4 py-16 text-center text-sm text-fb-mute sm:py-20">
              No products match your filters.
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-3 gap-1.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-4"
                  : "grid gap-3 sm:gap-4"
              }
            >
              {visibleItems.map((product) => (
                <article
                  key={product.id}
                  className={
                    view === "grid"
                      ? "group overflow-hidden rounded-md border border-fb-line bg-white shadow-sm transition hover:shadow-md sm:rounded-xl"
                      : "group grid overflow-hidden rounded-xl border border-fb-line bg-white shadow-sm transition hover:shadow-md sm:grid-cols-[140px_1fr] sm:rounded-2xl"
                  }
                >
                  <div
                    className={
                      view === "grid"
                        ? "relative aspect-[3/4] bg-fb-cream"
                        : "relative aspect-[3/4] bg-fb-cream sm:aspect-auto sm:min-h-[140px]"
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
                        sizes="(max-width: 640px) 33vw, (max-width: 1280px) 25vw, 18vw"
                      />
                    </Link>
                    {(product.onSale || product.isNew) && (
                      <span className="pointer-events-none absolute top-1.5 left-1.5 rounded bg-fb-pink px-1.5 py-0.5 text-[8px] font-bold tracking-wide text-white uppercase sm:top-2 sm:left-2 sm:text-[9px]">
                        {product.onSale ? "Sale" : "New"}
                      </span>
                    )}
                    <WishlistHeart
                      product={product}
                      className="absolute top-1 right-1 z-10 h-5 w-5 sm:top-2 sm:right-2 sm:h-9 sm:w-9"
                    />
                  </div>

                  <div className="p-1.5 sm:p-2.5">
                    <Link href={`/products/${product.id}`} className="block">
                      <h3 className="line-clamp-2 text-[10px] font-semibold leading-snug text-fb-ink sm:text-xs">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 text-[8px] text-fb-pink sm:text-[10px]">
                        {"★".repeat(starCount(product.rating))}
                        {"☆".repeat(5 - starCount(product.rating))}{" "}
                        <span className="text-fb-mute">({product.reviews})</span>
                        <span className="text-fb-mute">
                          {" "}
                          · Sold {(product.sold || 0).toLocaleString("en-PK")}+
                        </span>
                      </p>
                      <div className="mt-1">
                        <ProductPrice item={product} size="sm" />
                      </div>
                      <div className="mt-1 flex gap-1">
                        {product.colors.map((color) => (
                          <span
                            key={`${product.id}-${color.value}`}
                            className="h-2.5 w-2.5 rounded-full border border-fb-line sm:h-3 sm:w-3"
                            style={{ backgroundColor: color.value }}
                          />
                        ))}
                      </div>
                    </Link>
                    <div className="mt-1.5 grid grid-cols-2 gap-0.5 sm:mt-2 sm:gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleCart(product, defaultBuyOptions(product))}
                        className={
                          isInCart(product.uuid || product.id)
                            ? "inline-flex h-6 items-center justify-center rounded px-0.5 text-[7px] font-bold tracking-wide text-fb-pink uppercase sm:h-8 sm:rounded-md sm:px-1 sm:text-[9px] border border-fb-pink bg-fb-pink-mist"
                            : "inline-flex h-6 items-center justify-center rounded bg-fb-pink px-0.5 text-[7px] font-bold tracking-wide text-white uppercase transition hover:bg-fb-pink-deep sm:h-8 sm:rounded-md sm:px-1 sm:text-[9px]"
                        }
                      >
                        {isInCart(product.uuid || product.id) ? "Added ✓" : "Add to cart"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          buyNowItem(product, defaultBuyOptions(product));
                          pushRoute(router, "/checkout");
                        }}
                        className="inline-flex h-6 items-center justify-center rounded border border-fb-pink px-0.5 text-[7px] font-bold tracking-wide text-fb-pink uppercase transition hover:bg-fb-pink hover:text-white sm:h-8 sm:rounded-md sm:px-1 sm:text-[9px]"
                      >
                        Buy now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {hasMore && !loading ? (
            <div ref={sentinelRef} className="h-10" aria-hidden />
          ) : null}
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
