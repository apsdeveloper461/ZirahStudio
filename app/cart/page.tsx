"use client";

import Image from "next/image";
import Link from "next/link";
import ProductPrice from "../components/product/ProductPrice";
import { shippingAmount, taxAmount } from "../lib/shop";
import { useShop } from "../lib/ShopProvider";

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

export default function CartPage() {
  const { cart, updateQty, removeFromCart, cartCount, ready, settings } = useShop();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = shippingAmount(subtotal, settings);
  const tax = taxAmount(subtotal, settings);
  const total = subtotal + shipping + tax;

  return (
    <main className="flex-1 bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="zirah-fade-up text-[10px] font-bold tracking-[0.2em] text-zirah-graphite uppercase">
          Your bag
        </p>
        <h1 className="zirah-fade-up zirah-fade-up-delay-1 mt-2 font-primary text-5xl font-medium tracking-tight text-zirah-ink sm:text-6xl">
          SHOPPING CART
        </h1>

        {!ready ? (
          <p className="mt-10 text-sm text-zirah-graphite">Loading cart...</p>
        ) : !cart.length ? (
          <div className="mt-10 border border-zirah-stone-light bg-[#FAFAFA] px-6 py-20 text-center">
            <p className="text-sm text-zirah-graphite">Your cart is empty.</p>
            <Link
              href="/collections"
              className="mt-6 inline-flex h-12 items-center bg-zirah-black px-8 text-xs font-bold tracking-[0.15em] text-white uppercase transition hover:bg-zirah-charcoal"
            >
              Continue shopping &rarr;
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
            <ul className="space-y-6">
              {cart.map((item) => (
                <li
                  key={`${item.productId}|${item.size}|${item.color}`}
                  className="flex gap-6 border-b border-zirah-stone-light pb-6 last:border-0 last:pb-0"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative h-32 w-24 shrink-0 overflow-hidden bg-zirah-stone-light sm:h-40 sm:w-32 group"
                  >
                    <Image src={item.image} alt={item.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="128px" />
                  </Link>
                  <div className="min-w-0 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <Link href={`/products/${item.slug}`} className="text-sm font-semibold tracking-wide text-zirah-ink hover:underline">
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item)}
                          className="text-xs font-semibold text-zirah-graphite hover:text-zirah-black"
                          aria-label="Remove item"
                        >
                          ✕
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-zirah-graphite">
                        {item.size ? `Size ${item.size}` : "Size not selected"}
                        {item.color ? ` · ${item.color}` : ""}
                      </p>
                      <div className="mt-2 text-sm text-zirah-ink">
                        <ProductPrice
                          item={{
                            price: item.price,
                            packQty: item.packQty,
                            packDisplay: item.packDisplay,
                          }}
                          size="sm"
                          variant="cart"
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-4">
                      <div className="inline-flex h-10 items-center border border-zirah-stone-light">
                        <button
                          type="button"
                          onClick={() => updateQty(item, item.qty - 1)}
                          className="px-4 text-lg text-zirah-graphite hover:text-zirah-black transition-colors"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm font-medium text-zirah-ink">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item, item.qty + 1)}
                          className="px-4 text-lg text-zirah-graphite hover:text-zirah-black transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit bg-[#FAFAFA] border border-zirah-stone-light p-6">
              <h2 className="text-xs font-bold tracking-[0.15em] text-zirah-ink uppercase mb-6">Order summary</h2>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-zirah-graphite">{cartCount} items</span>
                <span className="font-medium text-zirah-ink">{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-zirah-graphite">Shipping</span>
                <span className="font-medium text-zirah-ink">{shipping ? formatPrice(shipping) : "Free"}</span>
              </div>
              {tax ? (
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-zirah-graphite">Tax</span>
                  <span className="font-medium text-zirah-ink">{formatPrice(tax)}</span>
                </div>
              ) : null}
              <div className="mt-6 flex justify-between border-t border-zirah-stone-light pt-6 text-base font-bold text-zirah-ink">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link
                href="/checkout"
                className="mt-8 flex h-14 items-center justify-center bg-zirah-black text-xs font-bold tracking-[0.15em] text-white uppercase transition hover:bg-zirah-charcoal"
              >
                Checkout &rarr;
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
