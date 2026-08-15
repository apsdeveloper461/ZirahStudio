"use client";

import Image from "next/image";
import Link from "next/link";
import { useShop } from "../lib/ShopProvider";

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

export default function WishlistPage() {
  const { wishlist, toggleWish, toggleCart, isInCart, ready } = useShop();

  return (
    <main className="flex-1 bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-bold tracking-[0.2em] text-fb-pink uppercase">
          Saved for later
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-medium text-fb-ink sm:text-4xl">
          Favorites
        </h1>

        {!ready ? (
          <p className="mt-10 text-sm text-fb-mute">Loading favorites...</p>
        ) : !wishlist.length ? (
          <div className="mt-10 rounded-2xl border border-fb-line bg-fb-pink-mist px-6 py-12 text-center">
            <p className="text-sm text-fb-mute">No favorites yet.</p>
            <Link
              href="/collections"
              className="mt-5 inline-flex h-11 items-center rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase"
            >
              Browse shop
            </Link>
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {wishlist.map((item) => (
              <li key={item.productId} className="overflow-hidden rounded-2xl border border-fb-line bg-white">
                <Link href={`/products/${item.slug}`} className="relative block aspect-[4/5] bg-fb-cream">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="25vw" />
                </Link>
                <div className="p-3">
                  <Link href={`/products/${item.slug}`} className="line-clamp-2 text-sm font-semibold text-fb-ink">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm font-bold">{formatPrice(item.price)}</p>
                  <div className="mt-3 flex gap-2">
                    {isInCart(item.productId) ? (
                      <button
                        type="button"
                        onClick={() =>
                          toggleCart({
                            id: item.slug,
                            uuid: item.productId,
                            name: item.name,
                            category: "Shop",
                            price: item.price,
                            rating: 5,
                            reviews: 0,
                            sold: 0,
                            image: item.image,
                            gallery: [item.image],
                            colors: [],
                            sizes: [],
                            features: [],
                            highlights: [],
                            description: "",
                            details: [],
                            fabricCare: [],
                          })
                        }
                        className="flex-1 rounded-md border border-fb-pink bg-fb-pink-mist px-2 py-2 text-center text-[10px] font-bold tracking-wide text-fb-pink uppercase"
                      >
                        Added ✓
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          toggleCart(
                            {
                              id: item.slug,
                              uuid: item.productId,
                              name: item.name,
                              category: "Shop",
                              price: item.price,
                              rating: 5,
                              reviews: 0,
                              sold: 0,
                              image: item.image,
                              gallery: [item.image],
                              colors: [],
                              sizes: [],
                              features: [],
                              highlights: [],
                              description: "",
                              details: [],
                              fabricCare: [],
                            },
                          )
                        }
                        className="flex-1 rounded-md bg-fb-pink px-2 py-2 text-[10px] font-bold tracking-wide text-white uppercase"
                      >
                        Add to cart
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        toggleWish({
                          id: item.slug,
                          uuid: item.productId,
                          name: item.name,
                          category: "Shop",
                          price: item.price,
                          rating: 5,
                          reviews: 0,
                          sold: 0,
                          image: item.image,
                          gallery: [item.image],
                          colors: [],
                          sizes: [],
                          features: [],
                          highlights: [],
                          description: "",
                          details: [],
                          fabricCare: [],
                        })
                      }
                      className="rounded-md border border-fb-line px-2 py-2 text-[10px] font-bold text-fb-pink uppercase"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
