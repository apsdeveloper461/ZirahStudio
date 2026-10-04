"use client";

import { useState } from "react";
import { useShop } from "../../lib/ShopProvider";
import type { Product } from "../../data/products";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

export default function WishlistHeart({
  product,
  className = "",
}: {
  product: Product
  className?: string
}) {
  const { toggleWish, isWished } = useShop();
  const id = product.uuid || product.id;
  const active = isWished(id);
  const [pop, setPop] = useState(false);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!active) {
          setPop(true);
          window.setTimeout(() => setPop(false), 450);
        }
        toggleWish(product);
      }}
      className={`flex items-center justify-center rounded-full shadow-md transition ${
        active ? "bg-zirah-stone-light" : "bg-white"
      } ${className}`}
    >
      <span className={`inline-flex ${pop ? "zirah-heart-pop" : ""}`}>
        <svg className="h-3 w-3 sm:h-[18px] sm:w-[18px]" viewBox="0 0 24 24" aria-hidden>
          {active ? (
            <path d={HEART_PATH} fill="#ea0066" />
          ) : (
            <path
              d={HEART_PATH}
              fill="none"
              stroke="#6f6f6f"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </span>
    </button>
  );
}
