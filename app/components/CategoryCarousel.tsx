"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categoryHref } from "../lib/categories";

type CategorySlide = {
  name: string;
  slug: string;
  image: string;
};

function perViewForWidth(width: number) {
  if (width < 480) return 2.2;
  if (width < 640) return 2.6;
  if (width < 768) return 3.4;
  if (width < 1024) return 4.4;
  if (width < 1280) return 5.4;
  return 6.4;
}

export default function CategoryCarousel({ items }: { items: CategorySlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(2.6);

  useEffect(() => {
    function update() {
      setPerView(perViewForWidth(window.innerWidth));
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, Math.floor(items.length - perView));

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, maxIndex]);

  const dots = useMemo(
    () => Array.from({ length: maxIndex + 1 }, (_, i) => i),
    [maxIndex],
  );

  function goTo(next: number) {
    if (maxIndex === 0) return;
    const wrapped = ((next % (maxIndex + 1)) + (maxIndex + 1)) % (maxIndex + 1);
    setIndex(wrapped);
  }

  return (
    <div
      className="relative mt-8 sm:mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative px-8 sm:px-10">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${(index * 100) / perView}%)`,
            }}
          >
            {items.map((category) => (
              <Link
                key={category.slug}
                href={categoryHref(category.slug)}
                className="group flex shrink-0 flex-col items-center px-2 text-center sm:px-3"
                style={{ width: `${100 / perView}%` }}
              >
                <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-zirah-stone-light bg-zirah-stone-light text-2xl font-bold text-zirah-black shadow-[0_10px_24px_rgba(234,0,102,0.12)] transition duration-500 group-hover:border-zirah-black group-hover:shadow-[0_14px_28px_rgba(234,0,102,0.22)] sm:h-28 sm:w-28 sm:text-3xl lg:h-32 lg:w-32">
                  {category.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    category.name.slice(0, 1)
                  )}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-zirah-ink">
                  {category.name}
                </h3>
                <span className="mt-1 text-[10px] font-semibold tracking-wide text-zirah-black uppercase sm:text-xs">
                  Shop now →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {maxIndex > 0 ? (
          <>
            <button
              type="button"
              aria-label="Previous categories"
              onClick={() => goTo(index - 1)}
              className="absolute top-12 left-0 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-base text-zirah-ink shadow-md transition hover:bg-zirah-black hover:text-white sm:top-14 sm:h-10 sm:w-10 sm:text-lg lg:top-16"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next categories"
              onClick={() => goTo(index + 1)}
              className="absolute top-12 right-0 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-base text-zirah-ink shadow-md transition hover:bg-zirah-black hover:text-white sm:top-14 sm:h-10 sm:w-10 sm:text-lg lg:top-16"
            >
              ›
            </button>
          </>
        ) : null}
      </div>

      {maxIndex > 0 ? (
        <div className="mt-6 flex justify-center gap-1.5 sm:mt-8 sm:gap-2">
          {dots.map((dot) => (
            <button
              key={dot}
              type="button"
              aria-label={`Go to category slide ${dot + 1}`}
              onClick={() => goTo(dot)}
              className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                dot === index
                  ? "w-6 bg-zirah-black sm:w-7"
                  : "w-1.5 bg-zirah-black/25 hover:bg-zirah-black/70 sm:w-2"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
