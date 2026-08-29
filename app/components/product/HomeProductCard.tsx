"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "../../data/products";
import { useShop } from "../../lib/ShopProvider";
import { pushRoute } from "../../lib/route-progress";
import ProductPrice from "./ProductPrice";
import WishlistHeart from "../shop/WishlistHeart";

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

export default function HomeProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { toggleCart, buyNowItem, isInCart } = useShop();
  const inCart = isInCart(product.uuid || product.id);
  const stars = starCount(product.rating);

  return (
    <article className="group w-[46%] min-w-[148px] shrink-0 overflow-hidden rounded-lg border border-fb-line bg-white shadow-sm transition hover:shadow-md sm:w-auto sm:min-w-0 sm:shrink sm:rounded-xl">
      <div className="relative aspect-[3/4] bg-fb-cream">
        <Link href={`/products/${product.id}`} className="absolute inset-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 33vw, 20vw"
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
      <div className="p-2 sm:p-2.5">
        <Link href={`/products/${product.id}`} className="block">
          <p className="text-[8px] font-bold tracking-[0.12em] text-fb-pink uppercase sm:text-[9px]">
            {product.parentCategory || product.category}
          </p>
          <h3 className="mt-0.5 line-clamp-2 text-[11px] font-semibold leading-snug text-fb-ink sm:text-xs">
            {product.name}
          </h3>
          <p className="mt-1 text-[9px] text-fb-pink sm:text-[10px]">
            {"★".repeat(stars)}
            {"☆".repeat(5 - stars)}{" "}
            <span className="text-fb-mute">({product.reviews || 0})</span>
          </p>
          <div className="mt-1">
            <ProductPrice item={product} size="sm" />
          </div>
        </Link>
        <div className="mt-2 grid grid-cols-2 gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => toggleCart(product, defaultBuyOptions(product))}
            className={
              inCart
                ? "inline-flex h-7 items-center justify-center rounded-md border border-fb-pink bg-fb-pink-mist px-1 text-[8px] font-bold tracking-wide text-fb-pink uppercase sm:h-8 sm:text-[9px]"
                : "inline-flex h-7 items-center justify-center rounded-md bg-fb-pink px-1 text-[8px] font-bold tracking-wide text-white uppercase transition hover:bg-fb-pink-deep sm:h-8 sm:text-[9px]"
            }
          >
            {inCart ? "Added ✓" : "Add to cart"}
          </button>
          <button
            type="button"
            onClick={() => {
              buyNowItem(product, defaultBuyOptions(product));
              pushRoute(router, "/checkout");
            }}
            className="inline-flex h-7 items-center justify-center rounded-md border border-fb-pink px-1 text-[8px] font-bold tracking-wide text-fb-pink uppercase transition hover:bg-fb-pink hover:text-white sm:h-8 sm:text-[9px]"
          >
            Buy now
          </button>
        </div>
      </div>
    </article>
  );
}
