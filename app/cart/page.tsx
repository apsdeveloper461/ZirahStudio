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
    <main className="flex-1 bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-bold tracking-[0.2em] text-fb-pink uppercase">
          Your bag
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-medium text-fb-ink sm:text-4xl">
          Shopping Cart
        </h1>

        {!ready ? (
          <p className="mt-10 text-sm text-fb-mute">Loading cart...</p>
        ) : !cart.length ? (
          <div className="mt-10 rounded-2xl border border-fb-line bg-fb-pink-mist px-6 py-12 text-center">
            <p className="text-sm text-fb-mute">Your cart is empty.</p>
            <Link
              href="/collections"
              className="mt-5 inline-flex h-11 items-center rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]">
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={`${item.productId}|${item.size}|${item.color}`}
                  className="flex gap-4 rounded-2xl border border-fb-line p-3 sm:p-4"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-fb-cream sm:h-28 sm:w-24"
                  >
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/products/${item.slug}`} className="text-sm font-semibold text-fb-ink">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-fb-mute">
                      {item.size ? `Size ${item.size}` : "Size not selected"}
                      {item.color ? ` · ${item.color}` : ""}
                    </p>
                    <div className="mt-2">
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
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-9 items-center rounded-md border border-fb-line">
                        <button
                          type="button"
                          onClick={() => updateQty(item, item.qty - 1)}
                          className="px-3 text-lg"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item, item.qty + 1)}
                          className="px-3 text-lg"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item)}
                        className="text-xs font-semibold text-fb-pink hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-2xl border border-fb-line p-5">
              <h2 className="text-sm font-bold text-fb-ink">Order summary</h2>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-fb-mute">{cartCount} items</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-fb-mute">Shipping</span>
                <span>{shipping ? formatPrice(shipping) : "Free"}</span>
              </div>
              {tax ? (
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-fb-mute">Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
              ) : null}
              <div className="mt-3 flex justify-between border-t border-fb-line pt-3 text-sm font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link
                href="/checkout"
                className="mt-5 flex h-11 items-center justify-center rounded-md bg-fb-pink text-xs font-bold tracking-[0.14em] text-white uppercase"
              >
                Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
