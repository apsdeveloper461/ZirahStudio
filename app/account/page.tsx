"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  fetchAccountDashboard,
  readToken,
  type AccountDashboard,
  type AccountProduct,
} from "../lib/shop";
import { submitProductReview, uploadPublicImage } from "../lib/products";
import { useShop } from "../lib/ShopProvider";
import { pushRoute } from "../lib/route-progress";

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

function formatDate(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const statusClass: Record<string, string> = {
  New: "bg-orange-50 text-orange-700",
  Processing: "bg-sky-50 text-sky-700",
  Shipped: "bg-violet-50 text-violet-700",
  "Out for Delivery": "bg-zirah-stone-light text-zirah-black",
  Delivered: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-gray-100 text-gray-600",
  Refunded: "bg-red-50 text-red-600",
};

function ReviewBox({
  product,
  customerName,
  onSaved,
}: {
  product: AccountProduct;
  customerName: string;
  onSaved: () => void;
}) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="mt-3 rounded-xl border border-zirah-stone-light bg-zirah-stone-light/50 p-3"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        setSaving(true);
        try {
          const images: string[] = [];
          for (const file of files) images.push(await uploadPublicImage(file, "reviews"));
          await submitProductReview(product.slug || product.productId, {
            name: customerName,
            rating,
            comment,
            images,
          });
          onSaved();
        } catch (err) {
          setError(err instanceof Error ? err.message : "Could not save review");
        } finally {
          setSaving(false);
        }
      }}
    >
      <p className="text-xs font-semibold text-zirah-ink">Write a review</p>
      <div className="mt-2 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className={`text-xl leading-none ${star <= rating ? "text-zirah-black" : "text-[#d1d5db]"}`}
          >
            ★
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="How was this product?"
        rows={3}
        className="mt-2 w-full rounded-md border border-zirah-stone-light px-3 py-2 text-sm outline-none focus:border-zirah-black"
      />
      <label className="mt-2 inline-flex h-9 cursor-pointer items-center rounded-md border border-dashed border-zirah-black/40 px-3 text-[11px] font-semibold text-zirah-black">
        + Add pictures
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          className="hidden"
          onChange={(e) => {
            setFiles(Array.from(e.target.files || []).slice(0, 4));
            e.currentTarget.value = "";
          }}
        />
      </label>
      {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={saving}
        className="mt-3 inline-flex h-9 items-center rounded-md bg-zirah-black px-4 text-[11px] font-bold tracking-wide text-white uppercase disabled:opacity-60"
      >
        {saving ? "Saving..." : "Submit review"}
      </button>
    </form>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const { customer, ready, logout } = useShop();
  const [data, setData] = useState<AccountDashboard | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  function load() {
    const token = readToken();
    if (!token) return;
    setLoading(true);
    fetchAccountDashboard(token)
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load account"))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    if (!ready) return;
    if (!customer) {
      router.replace("/login?next=/account");
      return;
    }
    load();
  }, [ready, customer, router]);

  if (!ready || !customer) {
    return (
      <main className="flex-1 bg-white px-4 py-16 text-center text-sm text-zirah-graphite">
        Loading account...
      </main>
    );
  }

  return (
    <main className="flex-1 bg-zirah-stone-light/40 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-zirah-black uppercase">
              My dashboard
            </p>
            <h1 className="mt-1 font-primary text-3xl font-medium text-zirah-ink sm:text-4xl">
              Hi {customer.name.split(" ")[0]}
            </h1>
            <p className="mt-1 text-sm text-zirah-graphite">{customer.email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              pushRoute(router, "/");
            }}
            className="text-sm font-semibold text-zirah-black"
          >
            Logout
          </button>
        </div>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

        <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Orders", data?.stats.orders ?? 0],
            ["Products bought", data?.stats.products ?? 0],
            ["Coupons", data?.stats.coupons ?? 0],
            ["Reviews pending", data?.stats.pendingReviews ?? 0],
          ].map(([label, value]) => (
            <article key={label} className="rounded-2xl border border-zirah-stone-light bg-white p-4">
              <p className="text-xs text-zirah-graphite">{label}</p>
              <p className="mt-1 text-2xl font-bold text-zirah-ink">{value}</p>
            </article>
          ))}
        </section>

        {loading ? (
          <p className="mt-8 text-sm text-zirah-graphite">Loading your orders...</p>
        ) : (
          <>
            <section className="mt-10">
              <h2 className="text-lg font-semibold text-zirah-ink">Order tracking</h2>
              <p className="mt-1 text-sm text-zirah-graphite">
                See what you bought and the status of each order.
              </p>
              {!data?.orders.length ? (
                <p className="mt-4 rounded-2xl border border-dashed border-zirah-stone-light bg-white px-4 py-10 text-center text-sm text-zirah-graphite">
                  You have not placed an order yet.{" "}
                  <Link href="/collections" className="font-semibold text-zirah-black">
                    Shop now
                  </Link>
                </p>
              ) : (
                <div className="mt-4 space-y-4">
                  {data.orders.map((order) => (
                    <article
                      key={order.id}
                      className="rounded-2xl border border-zirah-stone-light bg-white p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-zirah-ink">
                            {order.orderNumber}
                          </p>
                          <p className="text-xs text-zirah-graphite">
                            Placed {formatDate(order.createdAt)} · {order.paymentMethod}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            statusClass[order.status] || "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                        {order.timeline.map((step) => (
                          <div key={step.status} className="min-w-[110px] flex-1">
                            <div
                              className={`h-1.5 rounded-full ${
                                step.done ? "bg-zirah-black" : "bg-zirah-stone-light"
                              }`}
                            />
                            <p
                              className={`mt-2 text-[11px] font-semibold ${
                                step.current ? "text-zirah-black" : "text-zirah-graphite"
                              }`}
                            >
                              {step.status}
                            </p>
                            <p className="text-[10px] text-zirah-graphite">
                              {step.status === "New" && step.done
                                ? formatDate(step.at)
                                : step.current
                                  ? "Current"
                                  : step.done
                                    ? "Passed"
                                    : "Pending"}
                            </p>
                          </div>
                        ))}
                      </div>

                      {order.trackingNumber ? (
                        <p className="mt-3 text-xs text-zirah-graphite">
                          Tracking: {order.courier ? `${order.courier} · ` : ""}
                          {order.trackingNumber}
                        </p>
                      ) : null}

                      <ul className="mt-4 space-y-3">
                        {order.items.map((item) => (
                          <li key={item.id} className="flex gap-3">
                            <Link
                              href={`/products/${item.slug || item.productId}`}
                              className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-zirah-stone-light"
                            >
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt=""
                                  fill
                                  className="object-cover"
                                  sizes="64px"
                                />
                              ) : null}
                            </Link>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-zirah-ink">{item.name}</p>
                              <p className="text-xs text-zirah-graphite">
                                {[item.size, item.color].filter(Boolean).join(" · ") || "Standard"}
                                {" · "}
                                Qty {item.qty}
                              </p>
                              <p className="text-xs font-semibold text-zirah-black">
                                {formatPrice(item.price * item.qty)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-right text-sm font-bold text-zirah-ink">
                        Total {formatPrice(order.total)}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="mt-10">
              <h2 className="text-lg font-semibold text-zirah-ink">Coupon codes</h2>
              <p className="mt-1 text-sm text-zirah-graphite">
                {data?.coupons.length || 0} coupon
                {(data?.coupons.length || 0) === 1 ? "" : "s"} on your account.
              </p>
              {!data?.coupons.length ? (
                <p className="mt-4 rounded-2xl border border-dashed border-zirah-stone-light bg-white px-4 py-8 text-center text-sm text-zirah-graphite">
                  No coupon codes on this account yet.
                </p>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {data.coupons.map((coupon) => (
                    <article
                      key={`${coupon.source}-${coupon.code}`}
                      className="rounded-2xl border border-zirah-stone-light bg-white p-4"
                    >
                      <p className="text-[11px] font-bold tracking-[0.14em] text-zirah-black uppercase">
                        {coupon.used ? "Used" : "Available"}
                      </p>
                      <p className="mt-1 text-lg font-bold tracking-[0.12em] text-zirah-ink">
                        {coupon.code}
                      </p>
                      <p className="text-sm text-zirah-graphite">{coupon.name}</p>
                      <p className="mt-1 text-xs text-zirah-graphite">
                        {coupon.type === "Percentage"
                          ? `${coupon.value}% off`
                          : coupon.type === "Free Shipping"
                            ? "Free shipping"
                            : `PKR ${coupon.value} off`}
                        {coupon.date ? ` · ${formatDate(coupon.date)}` : ""}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="mt-10 mb-6">
              <h2 className="text-lg font-semibold text-zirah-ink">Product reviews</h2>
              <p className="mt-1 text-sm text-zirah-graphite">
                You can review a product only after you buy it.
              </p>
              {!data?.products.length ? (
                <p className="mt-4 rounded-2xl border border-dashed border-zirah-stone-light bg-white px-4 py-8 text-center text-sm text-zirah-graphite">
                  Buy a product to leave a review.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {data.products.map((product) => (
                    <article
                      key={product.productId}
                      className="rounded-2xl border border-zirah-stone-light bg-white p-4"
                    >
                      <div className="flex gap-3">
                        <Link
                          href={`/products/${product.slug || product.productId}`}
                          className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-zirah-stone-light"
                        >
                          {product.image ? (
                            <Image
                              src={product.image}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          ) : null}
                        </Link>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-zirah-ink">{product.name}</p>
                          <p className="text-xs text-zirah-graphite">
                            Order {product.lastOrderNumber} · {product.lastStatus} ·{" "}
                            {formatDate(product.lastOrderDate)}
                          </p>
                          {product.reviewed ? (
                            <p className="mt-2 text-xs font-semibold text-emerald-700">
                              Review submitted
                            </p>
                          ) : (
                            <ReviewBox
                              product={product}
                              customerName={customer.name}
                              onSaved={load}
                            />
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
