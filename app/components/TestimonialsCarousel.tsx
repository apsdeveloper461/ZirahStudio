"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HomeReview } from "../lib/products";

function Stars({ rating }: { rating: number }) {
  return (
    <p className="text-[11px] tracking-wide text-fb-pink sm:text-xs" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className="text-fb-line">{"★".repeat(5 - rating)}</span>
    </p>
  );
}

function ReviewCard({ item }: { item: HomeReview }) {
  return (
    <article className="relative h-full overflow-hidden rounded-3xl border border-fb-pink/15 bg-white p-5 shadow-[0_12px_40px_rgba(234,0,102,0.08)] sm:p-7">
      <div className="absolute top-0 right-0 h-20 w-20 rounded-bl-[4rem] bg-fb-pink-mist" />
      <p className="relative font-[family-name:var(--font-display)] text-4xl leading-none text-fb-pink">
        “
      </p>
      <Stars rating={item.rating} />
      <p className="relative mt-3 line-clamp-5 text-sm leading-relaxed text-fb-charcoal sm:text-base">
        {item.text}
      </p>
      {item.image ? (
        <div className="relative mt-4 h-16 w-16 overflow-hidden rounded-xl bg-fb-cream">
          <Image src={item.image} alt="" fill className="object-cover" sizes="64px" />
        </div>
      ) : null}
      <Link
        href={item.productHref}
        className="relative mt-4 inline-block max-w-full truncate text-[11px] font-bold tracking-[0.12em] text-fb-pink uppercase hover:underline"
      >
        {item.productName}
      </Link>
      <div className="relative mt-5 flex items-center gap-3 border-t border-fb-line/70 pt-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ea0066,#ff4d8d)] text-sm font-semibold text-white">
          {item.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-fb-ink">{item.name}</p>
          <p className="text-[11px] text-fb-mute">Verified buyer</p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsCarousel({ reviews }: { reviews: HomeReview[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reviews.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, reviews.length]);

  function goTo(next: number) {
    setIndex((next + reviews.length) % reviews.length);
  }

  return (
    <div
      className="relative mx-auto mt-8 max-w-2xl sm:mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-h-[300px] overflow-hidden sm:min-h-[320px]">
        {reviews.map((item, i) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              i === index
                ? "translate-x-0 scale-100 opacity-100"
                : i < index
                  ? "-translate-x-8 scale-[1.02] opacity-0"
                  : "translate-x-8 scale-[1.02] opacity-0"
            }`}
          >
            <ReviewCard item={item} />
          </div>
        ))}

        {reviews.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => goTo(index - 1)}
              className="absolute top-1/2 left-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-base text-fb-ink shadow-md transition hover:bg-fb-pink hover:text-white sm:left-3 sm:h-10 sm:w-10 sm:text-lg"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => goTo(index + 1)}
              className="absolute top-1/2 right-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-base text-fb-ink shadow-md transition hover:bg-fb-pink hover:text-white sm:right-3 sm:h-10 sm:w-10 sm:text-lg"
            >
              ›
            </button>
          </>
        ) : null}
      </div>

      {reviews.length > 1 ? (
        <div className="mt-5 flex justify-center gap-1.5 sm:gap-2">
          {reviews.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to review ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                i === index
                  ? "w-6 bg-fb-pink sm:w-7"
                  : "w-1.5 bg-fb-line hover:bg-fb-pink/70 sm:w-2"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
