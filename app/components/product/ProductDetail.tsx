"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "../../data/products";
import { pingProductView, submitProductReview, uploadPublicImage } from "../../lib/products";
import { fetchReviewStatus, readToken } from "../../lib/shop";
import { useShop } from "../../lib/ShopProvider";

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

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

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
  const stars = Math.max(0, Math.min(5, Math.round(product.rating || 0)));
  const ytActive = activeMedia.type === "video" ? youtubeId(activeMedia.src) : "";

  useEffect(() => {
    setActiveMedia(media[0] || { type: "image", src: product.gallery[0] });
  }, [product.id]);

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
      <div className="border-b border-fb-line bg-white px-4 py-3 sm:px-6 lg:px-8">
        <nav className="mx-auto max-w-7xl text-xs text-fb-mute">
          <Link href="/" className="hover:text-fb-pink">
            Home
          </Link>
          <span className="mx-2">›</span>
          <Link href="/collections" className="hover:text-fb-pink">
            Shop
          </Link>
          <span className="mx-2">›</span>
          <Link href="/collections" className="hover:text-fb-pink">
            {(product.categories?.length
              ? product.categories.join(" · ")
              : product.category) || "Shop"}
          </Link>
          <span className="mx-2">›</span>
          <span className="text-fb-ink">{product.name}</span>
        </nav>
      </div>

      <section className="bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[88px_1fr_1fr] lg:gap-6 xl:grid-cols-[96px_1.05fr_0.95fr]">
          <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:flex-col lg:overflow-visible">
            {media.map((item) => (
              <button
                key={`${item.type}-${item.src}`}
                type="button"
                onClick={() => setActiveMedia(item)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${
                  activeMedia.src === item.src && activeMedia.type === item.type
                    ? "border-fb-pink"
                    : "border-fb-line hover:border-fb-pink/50"
                }`}
              >
                {item.type === "video" ? (
                  youtubeId(item.src) ? (
                    <span className="flex h-full w-full items-center justify-center bg-fb-pink-mist text-fb-pink">
                      ▶
                    </span>
                  ) : (
                    <video src={item.src} muted className="h-full w-full object-cover" />
                  )
                ) : (
                  <Image src={item.src} alt="" fill className="object-cover" sizes="80px" />
                )}
                {item.type === "video" ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25 text-xs text-white">
                    ▶
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-2xl bg-fb-pink-mist lg:order-2">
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
              <Image
                src={activeMedia.src}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            )}
            {activeMedia.type === "image" ? (
              <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-fb-ink shadow-sm">
                ⌕
              </span>
            ) : null}
          </div>

          <div className="order-3">
            {product.isBestSeller && (
              <span className="inline-flex rounded bg-fb-pink-wash px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-fb-pink uppercase">
                Best seller
              </span>
            )}

            <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-fb-ink sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="text-fb-pink">
                {"★".repeat(stars)}
                {"☆".repeat(5 - stars)}
              </span>
              <span className="text-fb-mute">
                {Number(product.rating || 0).toFixed(1)} ({reviewCount} reviews)
              </span>
              <span className="text-fb-mute">·</span>
              <span className="text-fb-mute">
                Sold {product.sold.toLocaleString("en-PK")}+
              </span>
            </div>

            <p className="mt-4 text-2xl font-bold text-fb-ink">
              {product.onSale && product.salePrice ? (
                <>
                  <span className="text-fb-pink">{formatPrice(product.salePrice)}</span>{" "}
                  <span className="text-base font-medium text-fb-mute line-through">
                    {formatPrice(product.price)}
                  </span>
                </>
              ) : (
                formatPrice(product.price)
              )}
            </p>

            {product.colors.length ? (
            <div className="mt-6">
              <p className="text-sm text-fb-ink">
                Color: <span className="font-semibold">{color?.name}</span>
              </p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    aria-label={item.name}
                    onClick={() => setColor(item)}
                    className={`h-8 w-8 rounded-full border-2 ${
                      color?.value === item.value
                        ? "border-fb-pink"
                        : "border-fb-line"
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
                <p className="text-sm text-fb-ink">
                  Size: <span className="font-semibold">{size || "Select"}</span>
                </p>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-fb-pink hover:underline"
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
                          ? "min-w-14 rounded-md bg-fb-pink px-3 py-2 text-xs font-semibold text-white"
                          : "min-w-14 rounded-md border border-fb-line bg-white px-3 py-2 text-xs font-semibold text-fb-ink hover:border-fb-pink"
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
                          ? "min-w-14 rounded-md bg-fb-pink px-3 py-2 text-xs font-semibold text-white"
                          : "min-w-14 rounded-md border border-fb-line bg-white px-3 py-2 text-xs font-semibold text-fb-ink hover:border-fb-pink"
                      }
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-md border border-fb-line">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="h-full px-3 text-lg text-fb-ink"
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm font-semibold">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="h-full px-3 text-lg text-fb-ink"
                >
                  +
                </button>
              </div>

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
                    ? "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-md border border-fb-pink bg-fb-pink-mist px-5 text-xs font-bold tracking-[0.12em] text-fb-pink uppercase sm:flex-none sm:min-w-[200px]"
                    : "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-fb-pink px-5 text-xs font-bold tracking-[0.12em] text-white uppercase transition hover:bg-fb-pink-deep sm:flex-none sm:min-w-[200px]"
                }
              >
                {isInCart(product.uuid || product.id) ? "Added ✓" : "Add to cart"}
              </button>

              <button
                type="button"
                aria-label="Wishlist"
                onClick={() => toggleWish(product)}
                className={`flex h-12 w-12 items-center justify-center rounded-md border transition ${
                  isWished(product.uuid || product.id)
                    ? "border-fb-pink bg-fb-pink-mist text-fb-pink"
                    : "border-fb-line text-fb-pink hover:border-fb-pink"
                }`}
              >
                ♥
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                buyNowItem(product, {
                  qty,
                  size,
                  color: color?.name || "",
                });
                router.push("/checkout");
              }}
              className="mt-3 flex h-12 w-full items-center justify-center rounded-md border-2 border-fb-pink text-xs font-bold tracking-[0.14em] text-fb-pink uppercase transition hover:bg-fb-pink hover:text-white"
            >
              Buy now
            </button>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-fb-mute sm:grid-cols-4">
              {[
                "Secure Checkout",
                "Discreet Packaging",
                "Easy Returns",
                "Free Shipping",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-fb-pink-mist px-2 py-2 text-center"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-lg bg-fb-pink-wash px-3 py-2.5 text-xs text-fb-charcoal">
              <span aria-hidden>👁</span>
              <span>
                <strong className="text-fb-pink">{viewing} people</strong> are viewing
                this product now
              </span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-fb-mute">
              {product.description}
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-fb-line bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-5 overflow-x-auto border-b border-fb-line">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={
                  tab === item
                    ? "shrink-0 border-b-2 border-fb-pink pb-3 text-xs font-bold tracking-[0.12em] text-fb-pink uppercase"
                    : "shrink-0 pb-3 text-xs font-bold tracking-[0.12em] text-fb-mute uppercase hover:text-fb-pink"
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
                  <p className="text-sm leading-relaxed text-fb-mute">
                    {product.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {product.details.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-fb-charcoal"
                      >
                        <span className="mt-0.5 text-fb-pink">✓</span>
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
                      className="flex items-start gap-2 text-sm text-fb-charcoal"
                    >
                      <span className="mt-0.5 text-fb-pink">✓</span>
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
                      className="flex items-start gap-2 text-sm text-fb-charcoal"
                    >
                      <span className="mt-0.5 text-fb-pink">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "Shipping & Returns" && (
                <ul className="space-y-2 text-sm text-fb-charcoal">
                  <li>✓ Free shipping on orders over {settings.currency} {settings.freeShipMin.toLocaleString("en-PK")}</li>
                  <li>✓ Discreet packaging on every order</li>
                  <li>✓ Free return & exchange within 7 days</li>
                  <li>✓ Easy support via WhatsApp / email</li>
                </ul>
              )}

              {tab === "Reviews" && (
                <div className="space-y-4">
                  {!settings.productReviews ? (
                    <p className="rounded-xl border border-fb-line bg-white p-4 text-sm text-fb-mute">
                      Reviews are turned off right now.
                    </p>
                  ) : !reviewGateReady ? (
                    <p className="text-sm text-fb-mute">Checking review access...</p>
                  ) : canReview ? (
                    <form
                    className="rounded-xl border border-fb-line bg-white p-4"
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
                    <p className="text-sm font-semibold text-fb-ink">Write a review</p>
                    <input
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="Your name"
                      readOnly={Boolean(customer)}
                      className="mt-3 h-11 w-full rounded-md border border-fb-line px-3 text-sm outline-none focus:border-fb-pink"
                    />
                    <div className="mt-3 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          aria-label={`${star} star`}
                          onClick={() => setReviewerRating(star)}
                          className={`text-2xl leading-none ${
                            star <= reviewerRating ? "text-fb-pink" : "text-[#d1d5db]"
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
                      className="mt-2 w-full rounded-md border border-fb-line px-3 py-2 text-sm outline-none focus:border-fb-pink"
                    />
                    <label className="mt-2 inline-flex h-10 cursor-pointer items-center rounded-md border border-dashed border-fb-pink/40 px-3 text-xs font-semibold text-fb-pink">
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
                      <p className="mt-1 text-xs text-fb-mute">
                        {reviewerFiles.length} picture selected
                      </p>
                    ) : null}
                    {reviewError ? (
                      <p className="mt-2 text-xs text-rose-600">{reviewError}</p>
                    ) : null}
                    <button
                      type="submit"
                      disabled={reviewSaving}
                      className="mt-3 inline-flex h-10 items-center rounded-md bg-fb-pink px-4 text-xs font-bold tracking-wide text-white uppercase disabled:opacity-60"
                    >
                      {reviewSaving ? "Saving..." : "Submit review"}
                    </button>
                  </form>
                  ) : (
                    <p className="rounded-xl border border-fb-line bg-white p-4 text-sm text-fb-mute">
                      {hasReviewed ? (
                        "You already reviewed this product."
                      ) : customer ? (
                        "You can review this product after you buy it."
                      ) : (
                        <>
                          Login after buying to leave a review.{" "}
                          <Link href="/login?next=/account" className="font-semibold text-fb-pink">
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
                        className="rounded-xl border border-fb-line bg-fb-pink-mist/40 p-4"
                      >
                        <p className="text-xs text-fb-pink">
                          {"★".repeat(review.rating)}
                          {"☆".repeat(5 - review.rating)}
                        </p>
                        <p className="mt-2 text-sm text-fb-charcoal">{review.comment}</p>
                        {review.images?.length ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {review.images.map((src) => (
                              <span
                                key={src}
                                className="relative h-20 w-20 overflow-hidden rounded-lg border border-fb-line"
                              >
                                <Image src={src} alt="" fill className="object-cover" sizes="80px" />
                              </span>
                            ))}
                          </div>
                        ) : null}
                        <p className="mt-2 text-xs text-fb-mute">{review.name}</p>
                      </article>
                    ))
                  ) : (
                    <p className="text-sm text-fb-mute">No reviews yet.</p>
                  )}
                </div>
              )}
            </div>

            <aside className="space-y-3 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-fb-line bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold tracking-[0.16em] text-fb-pink uppercase">
                  Customer love
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-3xl text-fb-ink">
                  {Number(product.rating || 0).toFixed(1)}
                </p>
                <p className="text-sm text-fb-pink">
                  {"★".repeat(stars)}
                  {"☆".repeat(5 - stars)}
                </p>
                <p className="mt-1 text-xs text-fb-mute">{reviewCount} reviews</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-xl bg-fb-pink-mist px-2 py-3">
                    <p className="text-sm font-bold text-fb-ink">
                      {product.sold.toLocaleString("en-PK")}+
                    </p>
                    <p className="text-[10px] text-fb-mute">Sold</p>
                  </div>
                  <div className="rounded-xl bg-fb-pink-mist px-2 py-3">
                    <p className="text-sm font-bold text-fb-ink">{viewing}</p>
                    <p className="text-[10px] text-fb-mute">Viewing now</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-fb-pink-mist p-4">
                <p className="text-[10px] font-bold tracking-[0.16em] text-fb-pink uppercase">
                  Why girls love it
                </p>
                <ul className="mt-3 space-y-2">
                  {(product.highlights.length
                    ? product.highlights
                    : [
                        "Soft everyday comfort",
                        "Pretty lace finish",
                        "Discreet packaging",
                      ]
                  ).slice(0, 6).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-fb-charcoal">
                      <span className="mt-0.5 text-fb-pink">♥</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-fb-line bg-white p-4">
                <p className="text-[10px] font-bold tracking-[0.16em] text-fb-pink uppercase">
                  Shop with trust
                </p>
                <ul className="mt-3 space-y-2 text-sm text-fb-charcoal">
                  <li>✓ Secure checkout</li>
                  <li>✓ Discreet packaging</li>
                  <li>✓ Easy returns</li>
                  <li>✓ Free shipping over {settings.currency} {settings.freeShipMin.toLocaleString("en-PK")}</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between gap-3">
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-fb-ink">
              You May Also Like
            </h2>
            <Link
              href="/collections"
              className="text-xs font-bold tracking-[0.12em] text-fb-pink uppercase hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-fb-line bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative aspect-[4/5] bg-fb-cream">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="25vw"
                  />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-fb-pink">
                    ♥
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-semibold text-fb-ink">{item.name}</h3>
                  <p className="mt-1 text-xs text-fb-pink">
                    {"★".repeat(Math.max(0, Math.min(5, Math.round(item.rating || 0))))}
                    {"☆".repeat(5 - Math.max(0, Math.min(5, Math.round(item.rating || 0))))}
                    <span className="text-fb-mute"> ({item.reviews})</span>
                  </p>
                  <p className="mt-2 text-sm font-bold text-fb-ink">
                    {formatPrice(item.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
