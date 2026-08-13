"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "../../data/products";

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

export default function ProductDetail({ product, related }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Description");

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
            {product.category}
          </Link>
          <span className="mx-2">›</span>
          <span className="text-fb-ink">{product.name}</span>
        </nav>
      </div>

      <section className="bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[88px_1fr_1fr] lg:gap-6 xl:grid-cols-[96px_1.05fr_0.95fr]">
          <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:flex-col lg:overflow-visible">
            {product.gallery.map((image) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(image)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${
                  activeImage === image
                    ? "border-fb-pink"
                    : "border-fb-line hover:border-fb-pink/50"
                }`}
              >
                <Image src={image} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>

          <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-2xl bg-fb-pink-mist lg:order-2">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-fb-ink shadow-sm">
              ⌕
            </span>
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
                {"★".repeat(product.rating)}
                {"☆".repeat(5 - product.rating)}
              </span>
              <span className="text-fb-mute">
                {product.rating}.0 ({product.reviews} reviews)
              </span>
              <span className="text-fb-mute">·</span>
              <span className="text-fb-mute">
                Sold {product.sold.toLocaleString("en-PK")}+
              </span>
            </div>

            <p className="mt-4 text-2xl font-bold text-fb-ink">
              {formatPrice(product.price)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fb-mute">
              {product.description}
            </p>

            <div className="mt-6">
              <p className="text-sm text-fb-ink">
                Color: <span className="font-semibold">{color.name}</span>
              </p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    aria-label={item.name}
                    onClick={() => setColor(item)}
                    className={`h-8 w-8 rounded-full border-2 ${
                      color.value === item.value
                        ? "border-fb-pink"
                        : "border-fb-line"
                    }`}
                    style={{ backgroundColor: item.value }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-fb-ink">
                  Size: <span className="font-semibold">{size}</span>
                </p>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-fb-pink hover:underline"
                >
                  Need help?
                </Link>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSize(item)}
                    className={
                      size === item
                        ? "min-w-14 rounded-md bg-fb-pink px-3 py-2 text-xs font-semibold text-white"
                        : "min-w-14 rounded-md border border-fb-line bg-white px-3 py-2 text-xs font-semibold text-fb-ink hover:border-fb-pink"
                    }
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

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
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-fb-pink px-5 text-xs font-bold tracking-[0.12em] text-white uppercase transition hover:bg-fb-pink-deep sm:flex-none sm:min-w-[200px]"
              >
                Add to cart
              </button>

              <button
                type="button"
                aria-label="Wishlist"
                className="flex h-12 w-12 items-center justify-center rounded-md border border-fb-line text-fb-pink transition hover:border-fb-pink"
              >
                ♥
              </button>
            </div>

            <button
              type="button"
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
                <strong className="text-fb-pink">15 people</strong> are viewing
                this product now
              </span>
            </div>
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
                {item === "Reviews" ? `Reviews (${product.reviews})` : item}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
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
                  <li>✓ Free shipping on orders over PKR 5000</li>
                  <li>✓ Discreet packaging on every order</li>
                  <li>✓ Free return & exchange within 7 days</li>
                  <li>✓ Easy support via WhatsApp / email</li>
                </ul>
              )}

              {tab === "Reviews" && (
                <div className="space-y-4">
                  {[
                    "Fit is true and fabric feels premium.",
                    "Soft, pretty, and comfortable all day.",
                    "Packaging was discreet and delivery was quick.",
                  ].map((review, i) => (
                    <article
                      key={review}
                      className="rounded-xl border border-fb-line bg-fb-pink-mist/40 p-4"
                    >
                      <p className="text-xs text-fb-pink">★★★★★</p>
                      <p className="mt-2 text-sm text-fb-charcoal">{review}</p>
                      <p className="mt-2 text-xs text-fb-mute">
                        Verified buyer {i + 1}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-fb-pink-mist p-5">
              <div className="grid grid-cols-2 gap-4">
                {product.highlights.map((item) => (
                  <div key={item} className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-fb-pink/30 bg-white text-fb-pink">
                      ✦
                    </div>
                    <p className="mt-2 text-[11px] font-bold tracking-[0.08em] text-fb-ink uppercase">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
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
                    {"★".repeat(item.rating)}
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
