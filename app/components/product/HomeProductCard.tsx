"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "../../data/products";
import { useShop } from "../../lib/ShopProvider";
import { pushRoute } from "../../lib/route-progress";
import ProductPrice from "./ProductPrice";
import WishlistHeart from "../shop/WishlistHeart";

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
  const secondaryImage = product.gallery?.[1] || product.image;

  return (
    <article className="group flex flex-col min-w-[200px] shrink-0 sm:w-auto sm:min-w-0 sm:shrink">
      <div className="relative aspect-[3/4] overflow-hidden bg-zirah-stone-light sm:aspect-[4/5]">
        <Link href={`/products/${product.id}`} className="absolute inset-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 33vw, 20vw"
          />
          <Image
            src={secondaryImage}
            alt={product.name}
            fill
            className="absolute inset-0 object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 33vw, 20vw"
          />
        </Link>
        
        {(product.onSale || product.isNew) && (
          <span className="pointer-events-none absolute top-3 left-3 bg-zirah-black px-2 py-1 text-[9px] font-bold tracking-[0.15em] text-white uppercase sm:top-4 sm:left-4">
            {product.onSale ? "Sale" : "New"}
          </span>
        )}
        <WishlistHeart
          product={product}
          className="absolute top-2 right-2 z-10 h-8 w-8 sm:top-3 sm:right-3 sm:h-9 sm:w-9"
        />

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 ease-out group-hover:translate-y-0">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleCart(product, defaultBuyOptions(product));
            }}
            className={
              inCart
                ? "flex h-10 w-full items-center justify-center bg-white text-[10px] font-bold tracking-[0.15em] text-zirah-black uppercase"
                : "flex h-10 w-full items-center justify-center bg-zirah-black text-[10px] font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-white hover:text-zirah-black"
            }
          >
            {inCart ? "Added To Cart ✓" : "Quick Add +"}
          </button>
        </div>
      </div>
      <div className="mt-4 flex flex-col">
        <Link href={`/products/${product.id}`} className="block">
          <p className="text-[10px] font-bold tracking-[0.15em] text-zirah-graphite uppercase">
            {product.parentCategory || product.category}
          </p>
          <div className="mt-1 flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 text-sm font-semibold tracking-wide text-zirah-ink">
              {product.name}
            </h3>
            <div className="shrink-0 text-right">
              <ProductPrice item={product} size="sm" />
            </div>
          </div>
          {product.colors?.length > 0 && (
            <p className="mt-1.5 text-[11px] text-zirah-graphite">
              {product.colors.length} {product.colors.length === 1 ? "Color" : "Colors"}
            </p>
          )}
        </Link>
      </div>
    </article>
  );
}
