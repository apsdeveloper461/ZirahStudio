"use client";

import { useEffect, useState } from "react";
import { getApiUrl } from "../lib/api-url";

type PublicCoupon = {
  id: string
  code: string
  eventName: string
  description: string
  type: string
  value: number
}

const API_URL = getApiUrl();
const DISMISS_KEY = "zirah-coupon-popup-closed";

function discountText(coupon: PublicCoupon) {
  if (coupon.type === "Free Shipping") return "Free Shipping";
  if (coupon.type === "Percentage") return `${coupon.value}% OFF`;
  return `PKR ${coupon.value} OFF`;
}

const sparks = [
  { top: "12%", left: "10%", delay: "0s", size: "8px" },
  { top: "18%", right: "12%", delay: "0.4s", size: "6px" },
  { top: "42%", left: "6%", delay: "0.8s", size: "7px" },
  { top: "58%", right: "8%", delay: "0.2s", size: "9px" },
  { top: "78%", left: "14%", delay: "1s", size: "6px" },
  { top: "82%", right: "16%", delay: "0.6s", size: "8px" },
];

export default function CouponAlert() {
  const [coupon, setCoupon] = useState<PublicCoupon | null>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (window.localStorage.getItem(DISMISS_KEY) === "1") return;

    let cancelled = false;
    fetch(`${API_URL}/api/coupons/public`)
      .then((res) => res.json())
      .then((body: { items?: PublicCoupon[] }) => {
        if (cancelled) return;
        const item = body.items?.[0] || null;
        setCoupon(item);
        if (item) window.setTimeout(() => setOpen(true), 800);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  function closePopup() {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setOpen(false);
  }

  if (!open || !coupon) return null;

  const code = coupon.code;
  const eventName = coupon.eventName || "Deal unlocked";
  const description = coupon.description;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="zirah-coupon-backdrop fixed inset-0 z-[90] flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(234,0,102,0.28),rgba(0,0,0,0.55))] px-4">
      <div className="zirah-coupon-card relative w-full max-w-[360px] overflow-hidden rounded-[28px] bg-white p-6 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,77,141,0.18),transparent_58%)]" />
        {sparks.map((spark, i) => (
          <span
            key={i}
            className="zirah-coupon-spark pointer-events-none absolute rounded-full bg-zirah-black"
            style={{
              top: spark.top,
              left: spark.left,
              right: spark.right,
              width: spark.size,
              height: spark.size,
              animationDelay: spark.delay,
            }}
          />
        ))}

        <button
          type="button"
          aria-label="Close"
          onClick={closePopup}
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-zirah-graphite shadow-sm hover:bg-zirah-stone-light hover:text-zirah-black"
        >
          ✕
        </button>

        <div className="zirah-coupon-float relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zirah-black text-3xl text-white shadow-[0_10px_24px_rgba(234,0,102,0.35)]">
          ♥
        </div>

        <p className="relative mt-4 text-[11px] font-bold tracking-[0.22em] text-zirah-black uppercase">
          Special offer
        </p>
        <h2 className="relative mt-2 font-primary text-4xl font-medium text-zirah-ink">
          {eventName}
        </h2>
        <p className="zirah-coupon-pulse relative mt-2 text-xl font-bold text-zirah-black">
          {discountText(coupon)}
        </p>
        {description ? (
          <p className="relative mt-2 text-sm text-zirah-graphite">{description}</p>
        ) : null}

        <button
          type="button"
          onClick={() => void copyCode()}
          className="relative mt-6 w-full overflow-hidden rounded-2xl border-2 border-dashed border-zirah-black bg-zirah-stone-light px-4 py-4 transition hover:bg-white"
        >
          <span className="zirah-coupon-shimmer pointer-events-none absolute inset-0" />
          <span className="relative block text-[11px] tracking-[0.16em] text-zirah-graphite uppercase">
            Coupon code
          </span>
          <span className="relative mt-1 block text-2xl font-bold tracking-[0.14em] text-zirah-black">
            {code}
          </span>
          <span className="relative mt-1 block text-xs font-semibold text-zirah-ink">
            {copied ? "Copied 💕" : "Tap to copy"}
          </span>
        </button>
        <p className="relative mt-3 text-[11px] text-zirah-graphite">
          Use this code at checkout
        </p>
      </div>
    </div>
  );
}
