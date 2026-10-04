"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "../../data/products";
import { pingProductView, submitProductReview, uploadPublicImage } from "../../lib/products";
import { packPay } from "../../lib/pack-price";
import { fetchReviewStatus, readToken } from "../../lib/shop";
import { useShop } from "../../lib/ShopProvider";
import { trackViewContent } from "../../lib/meta-pixel";
import { pushRoute } from "../../lib/route-progress";
import ProductPrice from "./ProductPrice";
import ProductShare from "./ProductShare";

type ProductDetailProps = {
  product: Product;
  related: Product[];
};

const tabs = [
  "Description",
  "Details",
  "Fabric & Care",
  "Shipping & Returns",
  "Reviews",
] as const;

function youtubeId(url: string) {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/,
  );
  return match?.[1] || "";
}

type MediaItem = { type: "image" | "video"; src: string };

export default function ProductDetail({ product, related }: ProductDetailProps) {
  const router = useRouter();
  const { buyNowItem, toggleCart, toggleWish, isWished, isInCart, customer, settings } = useShop();
  const media: MediaItem[] = [
    ...product.gallery.map((src) => ({ type: "image" as const, src })),
    ...(product.videos || []).map((src) => ({ type: "video" as const, src })),
  ];
  const [activeMedia, setActiveMedia] = useState<MediaItem>(
    media[0] || { type: "image", src: product.gallery[0] },
  );
  const [color, setColor] = useState(product.colors[0] ?? null);
  const sizeBands = product.sizeBands?.length
    ? product.sizeBands
    : product.sizes.filter((item) => /^\d+$/.test(item));
  const sizeLetters = product.sizeLetters?.length
    ? product.sizeLetters
    : product.sizes.filter((item) => !/^\d+$/.test(item) && !/^\d+[A-Za-z]+$/.test(item));
  const [band, setBand] = useState(sizeBands[0] ?? "");
  const [letter, setLetter] = useState(sizeLetters[0] ?? "");
  const size = [band, letter].filter(Boolean).join("");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Description");
  const [viewing, setViewing] = useState(product.viewing || 0);
  const [reviewList, setReviewList] = useState(product.reviewList || []);
  const [reviewCount, setReviewCount] = useState(product.reviews);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState("");
  const [reviewerFiles, setReviewerFiles] = useState<File[]>([]);
  const [reviewSaving, setReviewSaving] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [canReview, setCanReview] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [reviewGateReady, setReviewGateReady] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const stars = Math.max(0, Math.min(5, Math.round(product.rating || 0)));
  const ytActive = activeMedia.type === "video" ? youtubeId(activeMedia.src) : "";
  const pay = packPay(product);
  const saveAmount =
    product.onSale && product.salePrice && product.price > pay
      ? product.price - pay
      : 0;
  const savePercent = saveAmount
    ? Math.round((saveAmount / product.price) * 100)
    : 0;
  const bullets = (product.highlights.length
    ? product.highlights
    : product.details
  ).slice(0, 4);
  const mediaIndex = Math.max(
    0,
    media.findIndex(
      (item) => item.src === activeMedia.src && item.type === activeMedia.type,
    ),
  );

  function showMedia(nextIndex: number) {
    if (!media.length) return;
    const next = media[(nextIndex + media.length) % media.length];
    if (next) setActiveMedia(next);
  }

  useEffect(() => {
    setActiveMedia(media[0] || { type: "image", src: product.gallery[0] });
  }, [product.id]);

  useEffect(() => {
    trackViewContent({
      id: product.id,
      uuid: product.uuid,
      name: product.name,
      price: packPay(product),
    });
  }, [product.id, product.uuid, product.name, product.price, product.salePrice]);

  useEffect(() => {
    setReviewList(product.reviewList || []);
    setReviewCount(product.reviews);
  }, [product.id, product.reviews]);

  useEffect(() => {
    if (customer?.name) setReviewerName(customer.name);
  }, [customer?.name]);

  useEffect(() => {
    let cancelled = false;
    fetchReviewStatus(product.id, readToken())
      .then((status) => {
        if (cancelled) return;
        setCanReview(Boolean(status.loggedIn && status.purchased && !status.reviewed));
        setHasReviewed(Boolean(status.reviewed));
        setReviewGateReady(true);
      })
      .catch(() => {
        if (!cancelled) setReviewGateReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [product.id, customer?.id]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomOpen(false);
      if (event.key === "ArrowRight") showMedia(mediaIndex + 1);
      if (event.key === "ArrowLeft") showMedia(mediaIndex - 1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [zoomOpen, mediaIndex]);

  useEffect(() => {
    const key = "fb-viewer-id";
    let viewerId = window.sessionStorage.getItem(key);
    if (!viewerId) {
      viewerId = `v-${Math.random().toString(36).slice(2)}-${Date.now()}`;
      window.sessionStorage.setItem(key, viewerId);
    }

    let cancelled = false;
    async function ping() {
      const next = await pingProductView(product.id, viewerId as string);
      if (!cancelled && typeof next === "number") setViewing(next);
    }
    ping();
    const timer = window.setInterval(ping, 20000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [product.id]);

  return (
    <>
      <div className="border-b border-zirah-stone-light bg-white px-4 py-3 sm:px-6 lg:px-8">
        <nav className="mx-auto max-w-7xl truncate text-xs text-zirah-graphite">
          <Link href="/" className="hover:text-zirah-black">
            Home
          </Link>
          <span className="mx-2">›</span>
          <Link href="/collections" className="hover:text-zirah-black">
            Shop
          </Link>
          <span className="mx-2">›</span>
          <Link href="/collections" className="hover:text-zirah-black">
            {product.parentCategory || product.category || "Shop"}
          </Link>
          <span className="mx-2">›</span>
          <span className="text-zirah-ink">{product.name}</span>
        </nav>
      </div>

      <section className="bg-white px-4 pt-5 pb-5 sm:px-6 sm:pt-8 sm:pb-8 lg:px-8 lg:pb-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] lg:items-start lg:gap-10">
          <div className="min-w-0">
            {/* Desktop Gallery Grid */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-4 lg:pb-16">
              {media.map((item, index) => (
                <div key={`${item.src}-${index}`} className="relative aspect-[3/4] bg-zirah-stone-light overflow-hidden group">
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMedia(item);
                        setZoomOpen(true);
                      }}
                      className="absolute inset-0 w-full h-full cursor-zoom-in"
                    >
                      <Image
                        src={item.src}
                        alt={`${product.name} ${index + 1}`}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                        sizes="50vw"
                      />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile / Tablet Gallery Viewer */}
            <div className="lg:hidden">
              <div className="relative overflow-hidden bg-zirah-stone-light">
                <div className="relative flex aspect-[4/5] items-center justify-center">
                  {activeMedia.type === "video" ? (
                    ytActive ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${ytActive}`}
                        title={product.name}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    ) : (
                      <video
                        key={activeMedia.src}
                        src={activeMedia.src}
                        controls
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      className="absolute inset-0 cursor-zoom-in"
                      aria-label="View full image"
                    >
                      <Image
                        src={activeMedia.src}
                        alt={product.name}
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 52vw"
                      />
                    </button>
                  )}
                </div>
                {media.length > 1 ? (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() => showMedia(mediaIndex - 1)}
                      className="absolute top-1/2 left-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-lg text-zirah-ink shadow-md hover:text-zirah-black"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() => showMedia(mediaIndex + 1)}
                      className="absolute top-1/2 right-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-lg text-zirah-ink shadow-md hover:text-zirah-black"
                    >
                      ›
                    </button>
                  </>
                ) : null}
                {savePercent ? (
                  <span className="absolute top-4 left-4 z-10 bg-zirah-black px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
                    {savePercent}% off
                  </span>
                ) : product.isNew ? (
                  <span className="absolute top-4 left-4 z-10 bg-zirah-ink px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
                    New
                  </span>
                ) : null}
              </div>

              {media.length > 1 ? (
                <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                  {media.map((item, index) => {
                    const active =
                      activeMedia.src === item.src && activeMedia.type === item.type;
                    return (
                      <button
                        key={`${item.type}-${item.src}`}
                        type="button"
                        onClick={() => setActiveMedia(item)}
                        className={`relative h-20 w-16 shrink-0 overflow-hidden bg-zirah-stone-light ${
                          active
                            ? "opacity-100 ring-1 ring-zirah-black"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        {item.type === "video" ? (
                          <span className="flex h-full w-full items-center justify-center text-zirah-black">
                            ▶
                          </span>
                        ) : (
                          <Image
                            src={item.src}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        )}
                        <span className="sr-only">Image {index + 1}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="flex flex-wrap gap-2">
              {product.isBestSeller ? (
                <span className="inline-flex rounded-full bg-zirah-stone-light px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-zirah-black uppercase">
                  Best seller
                </span>
              ) : null}
              {product.onSale ? (
                <span className="inline-flex rounded-full bg-zirah-ink px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                  Sale
                </span>
              ) : null}
              {settings.codEnabled ? (
                <span className="inline-flex rounded-full border border-zirah-stone-light bg-white px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-zirah-charcoal uppercase">
                  Cash on delivery
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 font-primary text-[1.65rem] leading-tight font-medium tracking-tight text-zirah-ink sm:text-3xl">
              {product.name}
            </h1>
            {product.sku ? (
              <p className="mt-1.5 text-sm text-zirah-graphite">
                SKU: <span className="font-medium text-zirah-charcoal">{product.sku}</span>
              </p>
            ) : null}

            <button
              type="button"
              onClick={() => {
                setTab("Reviews");
                window.document.getElementById("product-tabs")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
            >
              <span className="text-zirah-black">
                {"★".repeat(stars)}
                {"☆".repeat(5 - stars)}
              </span>
              <span className="font-semibold text-zirah-ink">
                {Number(product.rating || 0).toFixed(1)}
              </span>
              <span className="text-zirah-graphite underline decoration-zirah-stone-light underline-offset-2">
                {reviewCount} reviews
              </span>
              <span className="text-zirah-graphite">· Sold {product.sold.toLocaleString("en-PK")}+</span>
            </button>

            <div className="mt-8 border-t border-zirah-stone-light pt-8">
              <ProductPrice item={product} size="lg" />
              {saveAmount ? (
                <p className="mt-1 text-sm font-semibold text-zirah-graphite">
                  You save Rs {saveAmount.toLocaleString("en-PK")}
                </p>
              ) : null}
            </div>

            {bullets.length ? (
              <ul className="mt-8 space-y-2.5">
                {bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[13px] text-zirah-charcoal"
                  >
                    <span className="mt-0.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-zirah-black" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {product.colors.length ? (
            <div className="mt-6">
              <p className="text-sm text-zirah-ink">
                Color: <span className="font-semibold">{color?.name}</span>
              </p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    aria-label={item.name}
                    onClick={() => setColor(item)}
                    className={`h-9 w-9 rounded-full border-2 shadow-sm ${
                      color?.value === item.value
                        ? "border-zirah-black ring-2 ring-zirah-black/30"
                        : "border-white outline outline-zirah-stone-light"
                    }`}
                    style={{ backgroundColor: item.value }}
                  />
                ))}
              </div>
            </div>
            ) : null}

            {sizeBands.length || sizeLetters.length ? (
            <div className="mt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-zirah-ink">
                  Size: <span className="font-semibold">{size || "Select"}</span>
                </p>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-zirah-black hover:underline"
                >
                  Need help?
                </Link>
              </div>
              {sizeBands.length ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {sizeBands.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setBand(item)}
                      className={
                        band === item
                          ? "min-w-12 rounded-full bg-zirah-black px-3 py-2 text-xs font-semibold text-white"
                          : "min-w-12 rounded-full border border-zirah-stone-light bg-white px-3 py-2 text-xs font-semibold text-zirah-ink hover:border-zirah-black"
                      }
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
              {sizeLetters.length ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {sizeLetters.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLetter(item)}
                      className={
                        letter === item
                          ? "min-w-12 rounded-full bg-zirah-black px-3 py-2 text-xs font-semibold text-white"
                          : "min-w-12 rounded-full border border-zirah-stone-light bg-white px-3 py-2 text-xs font-semibold text-zirah-ink hover:border-zirah-black"
                      }
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            ) : null}

            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-zirah-stone-light bg-white">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="h-full px-4 text-lg text-zirah-ink"
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="h-full px-4 text-lg text-zirah-ink"
                >
                  +
                </button>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <ProductShare
                  name={product.name}
                  price={pay}
                  onSale={product.onSale}
                  savePercent={savePercent}
                />
                <button
                  type="button"
                  aria-label="Wishlist"
                  onClick={() => toggleWish(product)}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                    isWished(product.uuid || product.id)
                      ? "border-zirah-black bg-zirah-stone-light text-zirah-black"
                      : "border-zirah-stone-light text-zirah-black hover:border-zirah-black"
                  }`}
                >
                  ♥
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  buyNowItem(product, {
                    qty,
                    size,
                    color: color?.name || "",
                  });
                  pushRoute(router, "/checkout");
                }}
                className="flex h-14 items-center justify-center bg-zirah-black text-xs font-bold tracking-[0.15em] text-white uppercase transition hover:bg-zirah-charcoal"
              >
                Buy now
              </button>
              <button
                type="button"
                onClick={() =>
                  toggleCart(product, {
                    qty,
                    size,
                    color: color?.name || "",
                  })
                }
                className={
                  isInCart(product.uuid || product.id)
                    ? "flex h-14 items-center justify-center border border-zirah-black bg-white text-xs font-bold tracking-[0.15em] text-zirah-black uppercase"
                    : "flex h-14 items-center justify-center border border-zirah-black text-xs font-bold tracking-[0.15em] text-zirah-black uppercase transition hover:bg-zirah-black hover:text-white"
                }
              >
                {isInCart(product.uuid || product.id) ? "Added ✓" : "Add to cart"}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-zirah-charcoal sm:grid-cols-4">
              {[
                ["🔒", "Secure pay"],
                ["📦", "Premium box"],
                ["↩", "Easy returns"],
                ["🚚", `Free over ${settings.freeShipMin.toLocaleString("en-PK")}`],
              ].map(([icon, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-zirah-stone-light bg-white px-2 py-2.5 text-center"
                >
                  <p className="text-sm">{icon}</p>
                  <p className="mt-1 font-medium">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-zirah-stone-light px-3 py-2.5 text-xs text-zirah-charcoal">
              <span aria-hidden>👁</span>
              <span>
                <strong className="text-zirah-black">{viewing} people</strong> are looking
                at this right now
              </span>
            </div>
          </div>
        </div>
      </section>

      {zoomOpen && activeMedia.type === "image" ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setZoomOpen(false)}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg text-zirah-ink"
          >
            ×
          </button>
          <div
            className="relative h-[86vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={activeMedia.src}
              alt={product.name}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      ) : null}

      <div className="fixed inset-x-0 bottom-[4.75rem] z-[60] border-t border-zirah-stone-light bg-white/95 p-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <div className="min-w-0 shrink">
            <ProductPrice item={product} size="sm" />
          </div>
          <button
            type="button"
            onClick={() =>
              toggleCart(product, { qty, size, color: color?.name || "" })
            }
            className="h-12 shrink-0 rounded-full border border-zirah-black px-3 text-[11px] font-bold tracking-wide text-zirah-black uppercase"
          >
            Cart
          </button>
          <button
            type="button"
            onClick={() => {
              buyNowItem(product, { qty, size, color: color?.name || "" });
              pushRoute(router, "/checkout");
            }}
            className="zirah-buy-now-pulse flex h-12 min-w-0 flex-1 items-center justify-center bg-zirah-black px-5 text-[11px] font-bold tracking-[0.14em] text-white uppercase"
          >
            Buy now
          </button>
        </div>
      </div>

      <section id="product-tabs" className="border-y border-zirah-stone-light bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-5 overflow-x-auto border-b border-zirah-stone-light">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={
                  tab === item
                    ? "shrink-0 border-b-2 border-zirah-black pb-3 text-xs font-bold tracking-[0.12em] text-zirah-black uppercase"
                    : "shrink-0 pb-3 text-xs font-bold tracking-[0.12em] text-zirah-graphite uppercase hover:text-zirah-black"
                }
              >
                {item === "Reviews" ? `Reviews (${reviewCount})` : item}
              </button>
            ))}
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              {tab === "Description" && (
                <>
                  <p className="text-sm leading-relaxed text-zirah-graphite">
                    {product.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {product.details.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-zirah-charcoal"
                      >
                        <span className="mt-0.5 text-zirah-black">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {tab === "Details" && (
                <ul className="space-y-2">
                  {product.details.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-zirah-charcoal"
                    >
                      <span className="mt-0.5 text-zirah-black">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "Fabric & Care" && (
                <ul className="space-y-2">
                  {product.fabricCare.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-zirah-charcoal"
                    >
                      <span className="mt-0.5 text-zirah-black">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "Shipping & Returns" && (
                <ul className="space-y-2 text-sm text-zirah-charcoal">
                  <li>✓ Free shipping on orders over {settings.currency} {settings.freeShipMin.toLocaleString("en-PK")}</li>
                  <li>✓ Premium packaging on every order</li>
                  <li>✓ Free return & exchange within 7 days</li>
                  <li>✓ Easy support via WhatsApp / email</li>
                </ul>
              )}

              {tab === "Reviews" && (
                <div className="space-y-4">
                  {!settings.productReviews ? (
                    <p className="rounded-xl border border-zirah-stone-light bg-white p-4 text-sm text-zirah-graphite">
                      Reviews are turned off right now.
                    </p>
                  ) : !reviewGateReady ? (
                    <p className="text-sm text-zirah-graphite">Checking review access...</p>
                  ) : canReview ? (
                    <form
                    className="rounded-xl border border-zirah-stone-light bg-white p-4"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        setReviewSaving(true);
                        setReviewError("");
                        const images: string[] = [];
                        for (const file of reviewerFiles) {
                          images.push(await uploadPublicImage(file, "reviews"));
                        }
                        const saved = await submitProductReview(product.id, {
                          name: reviewerName,
                          rating: reviewerRating,
                          comment: reviewerComment,
                          images,
                        });
                        if (saved) {
                          setReviewList((list) => [saved, ...list]);
                          setReviewCount((count) => count + 1);
                          setReviewerComment("");
                          setReviewerRating(5);
                          setReviewerFiles([]);
                          setCanReview(false);
                          setHasReviewed(true);
                        }
                      } catch (err) {
                        setReviewError(
                          err instanceof Error ? err.message : "Could not save review",
                        );
                      } finally {
                        setReviewSaving(false);
                      }
                    }}
                  >
                    <p className="text-sm font-semibold text-zirah-ink">Write a review</p>
                    <input
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Your name"
                      readOnly={Boolean(customer)}
                      className="mt-3 h-11 w-full rounded-md border border-zirah-stone-light px-3 text-sm outline-none focus:border-zirah-black"
                    />
                    <div className="mt-3 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          aria-label={`${star} star`}
                          onClick={() => setReviewerRating(star)}
                          className={`text-2xl leading-none ${
                            star <= reviewerRating ? "text-zirah-black" : "text-[#d1d5db]"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={reviewerComment}
                      onChange={(e) => setReviewerComment(e.target.value)}
                      placeholder="Share your experience"
                      rows={3}
                      className="mt-2 w-full rounded-md border border-zirah-stone-light px-3 py-2 text-sm outline-none focus:border-zirah-black"
                    />
                    <label className="mt-2 inline-flex h-10 cursor-pointer items-center rounded-md border border-dashed border-zirah-black/40 px-3 text-xs font-semibold text-zirah-black">
                      + Add pictures
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          setReviewerFiles(Array.from(e.target.files || []).slice(0, 4));
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                    {reviewerFiles.length ? (
                      <p className="mt-1 text-xs text-zirah-graphite">
                        {reviewerFiles.length} picture selected
                      </p>
                    ) : null}
                    {reviewError ? (
                      <p className="mt-2 text-xs text-rose-600">{reviewError}</p>
                    ) : null}
                    <button
                      type="submit"
                      disabled={reviewSaving}
                      className="mt-3 inline-flex h-10 items-center rounded-md bg-zirah-black px-4 text-xs font-bold tracking-wide text-white uppercase disabled:opacity-60"
                    >
                      {reviewSaving ? "Saving..." : "Submit review"}
                    </button>
                  </form>
                  ) : (
                    <p className="rounded-xl border border-zirah-stone-light bg-white p-4 text-sm text-zirah-graphite">
                      {hasReviewed ? (
                        "You already reviewed this product."
                      ) : customer ? (
                        "You can review this product after you buy it."
                      ) : (
                        <>
                          Login after buying to leave a review.{" "}
                          <Link href="/login?next=/account" className="font-semibold text-zirah-black">
                            Login
                          </Link>
                        </>
                      )}
                    </p>
                  )}

                  {reviewList.length ? (
                    reviewList.map((review, i) => (
                      <article
                        key={`${review.name}-${i}`}
                        className="rounded-xl border border-zirah-stone-light bg-zirah-stone-light/40 p-4"
                      >
                        <p className="text-xs text-zirah-black">
                          {"★".repeat(review.rating)}
                          {"☆".repeat(5 - review.rating)}
                        </p>
                        <p className="mt-2 text-sm text-zirah-charcoal">{review.comment}</p>
                        {review.images?.length ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {review.images.map((src) => (
                              <span
                                key={src}
                                className="relative h-20 w-20 overflow-hidden rounded-lg border border-zirah-stone-light"
                              >
                                <Image src={src} alt="" fill className="object-cover" sizes="80px" />
                              </span>
                            ))}
                          </div>
                        ) : null}
                        <p className="mt-2 text-xs text-zirah-graphite">{review.name}</p>
                      </article>
                    ))
                  ) : (
                    <p className="text-sm text-zirah-graphite">No reviews yet.</p>
                  )}
                </div>
              )}
            </div>

            <aside className="space-y-3 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-zirah-stone-light bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold tracking-[0.16em] text-zirah-black uppercase">
                  Customer love
                </p>
                <p className="mt-2 font-primary text-3xl text-zirah-ink">
                  {Number(product.rating || 0).toFixed(1)}
                </p>
                <p className="text-sm text-zirah-black">
                  {"★".repeat(stars)}
                  {"☆".repeat(5 - stars)}
                </p>
                <p className="mt-1 text-xs text-zirah-graphite">{reviewCount} reviews</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-xl bg-zirah-stone-light px-2 py-3">
                    <p className="text-sm font-bold text-zirah-ink">
                      {product.sold.toLocaleString("en-PK")}+
                    </p>
                    <p className="text-[10px] text-zirah-graphite">Sold</p>
                  </div>
                  <div className="rounded-xl bg-zirah-stone-light px-2 py-3">
                    <p className="text-sm font-bold text-zirah-ink">{viewing}</p>
                    <p className="text-[10px] text-zirah-graphite">Viewing now</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-zirah-stone-light p-4">
                <p className="text-[10px] font-bold tracking-[0.16em] text-zirah-black uppercase">
                  Why girls love it
                </p>
                <ul className="mt-3 space-y-2">
                  {(product.highlights.length
                    ? product.highlights
                    : [
                        "Soft everyday comfort",
                        "Pretty lace finish",
                        "Premium packaging",
                      ]
                  ).slice(0, 6).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-zirah-charcoal">
                      <span className="mt-0.5 text-zirah-black">♥</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-zirah-stone-light bg-white p-4">
                <p className="text-[10px] font-bold tracking-[0.16em] text-zirah-black uppercase">
                  Shop with trust
                </p>
                <ul className="mt-3 space-y-2 text-sm text-zirah-charcoal">
                  <li>✓ Secure checkout</li>
                  <li>✓ Premium packaging</li>
                  <li>✓ Easy returns</li>
                  <li>✓ Free shipping over {settings.currency} {settings.freeShipMin.toLocaleString("en-PK")}</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pt-12 pb-24 sm:px-6 lg:px-8 lg:pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between gap-3">
            <h2 className="font-primary text-3xl text-zirah-ink">
              You May Also Like
            </h2>
            <Link
              href="/collections"
              className="text-xs font-bold tracking-[0.12em] text-zirah-black uppercase hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-zirah-stone-light bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative aspect-[3/4] bg-[#fbf6f8]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-2 transition duration-500 group-hover:scale-105"
                    sizes="25vw"
                  />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-zirah-black">
                    ♥
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="line-clamp-2 text-sm font-semibold text-zirah-ink">{item.name}</h3>
                  <p className="mt-1 text-xs text-zirah-black">
                    {"★".repeat(Math.max(0, Math.min(5, Math.round(item.rating || 0))))}
                    {"☆".repeat(5 - Math.max(0, Math.min(5, Math.round(item.rating || 0))))}
                    <span className="text-zirah-graphite"> ({item.reviews})</span>
                  </p>
                  <div className="mt-2">
                    <ProductPrice item={item} size="sm" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
