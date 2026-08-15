"use client";

import { useEffect, useState } from "react";

type PublicCoupon = {
  id: string
  code: string
  eventName: string
  type: string
  value: number
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:4000";

function discountText(coupon: PublicCoupon) {
  if (coupon.type === "Free Shipping") return "Free Shipping";
  if (coupon.type === "Percentage") return `${coupon.value}% OFF`;
  return `PKR ${coupon.value} OFF`;
}

export default function CouponBanner() {
  const [coupons, setCoupons] = useState<PublicCoupon[]>([]);
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/coupons/public`)
      .then((res) => res.json())
      .then((body: { items?: PublicCoupon[] }) => setCoupons(body.items || []))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (coupons.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % coupons.length);
      setCopied(false);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [coupons.length]);

  if (!coupons.length) return null;

  const coupon = coupons[index % coupons.length];

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="bg-fb-ink px-4 py-2 text-center text-[11px] font-semibold tracking-[0.14em] text-white uppercase sm:text-xs">
      <span className="inline-flex flex-wrap items-center justify-center gap-2">
        <span
          key={coupon.id + index}
          className="fb-coupon-bar inline-flex items-center justify-center gap-2"
        >
          <span className="text-fb-pink-soft" aria-hidden>
            ♥
          </span>
          <span>{coupon.eventName}</span>
          <span className="text-white/40">·</span>
          <span className="text-fb-pink-soft">{discountText(coupon)}</span>
          <span className="text-white/40">·</span>
          <span>
            Code <span className="tracking-[0.18em] text-fb-pink-soft">{coupon.code}</span>
          </span>
        </span>
        <button
          type="button"
          onClick={() => void copyCode()}
          className="rounded-full bg-fb-pink px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase transition hover:bg-fb-pink-soft"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </span>
    </div>
  );
}
