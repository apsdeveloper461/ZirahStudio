"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroSlide } from "../lib/home";

const fallbackSlides: HeroSlide[] = [
  {
    src: "/home/hero-slide-2.png",
    alt: "Innerwear collection",
    label: "Innerwear",
    href: "/collections?category=bras",
  },
  {
    src: "/home/hero-beauty.png",
    alt: "Beauty essentials",
    label: "Beauty",
    href: "/collections?category=beauty",
  },
  {
    src: "/home/hero-kitchen.png",
    alt: "Kitchen essentials",
    label: "Kitchen",
    href: "/collections?category=kitchen",
  },
];

export default function HomeHero({ slides }: { slides?: HeroSlide[] }) {
  const list = slides?.length ? slides : fallbackSlides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || list.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % list.length);
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, list.length]);

  function goTo(next: number) {
    setIndex((next + list.length) % list.length);
  }

  const current = list[index] || list[0];

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff7fa_0%,#ffe8f1_45%,#fff0f5_100%)]">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-16">
        <div className="relative z-10 max-w-xl order-2 lg:order-1">
          <p className="fb-fade-up text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            Innerwear · Beauty · Home
          </p>
          <h1 className="fb-fade-up fb-fade-up-delay-1 mt-3 font-[family-name:var(--font-display)] text-[2rem] leading-[1.12] font-medium tracking-tight text-fb-ink sm:mt-4 sm:text-5xl lg:text-6xl">
            One shop for{" "}
            <span className="text-fb-pink italic">every you</span>
          </h1>
          <p className="fb-fade-up fb-fade-up-delay-2 mt-3 max-w-md text-sm leading-relaxed text-fb-mute sm:mt-4 sm:text-base">
            From innerwear and beauty to electronics, kitchen and home —
            curated for women in Pakistan.
          </p>

          <div className="fb-fade-up fb-fade-up-delay-2 mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
            <Link
              href="/collections"
              className="inline-flex h-11 items-center justify-center rounded-md bg-fb-pink px-6 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-fb-pink-deep sm:h-12"
            >
              Shop all →
            </Link>
            <Link
              href="/categories"
              className="inline-flex h-11 items-center justify-center rounded-md border border-fb-ink/20 bg-white px-6 text-xs font-bold tracking-[0.14em] text-fb-ink uppercase transition hover:border-fb-pink hover:text-fb-pink sm:h-12"
            >
              Browse categories
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
            {["Innerwear", "Beauty", "Hair", "Kitchen", "Home"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-fb-pink/20 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-fb-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-md order-1 lg:order-2 lg:max-w-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-fb-pink/10 blur-2xl sm:-inset-4" />

          <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(234,0,102,0.18)] sm:rounded-[1.5rem]">
            <div className="relative aspect-[5/4] w-full bg-fb-pink-mist sm:aspect-[5/4] lg:aspect-[4/3]">
              {list.map((slide, i) => (
                <div
                  key={`${slide.src}-${slide.label}`}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    i === index
                      ? "translate-x-0 scale-100 opacity-100"
                      : i < index
                        ? "-translate-x-8 scale-[1.02] opacity-0"
                        : "translate-x-8 scale-[1.02] opacity-0"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={i === 0}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
              ))}
            </div>

            {current ? (
              <Link
                href={current.href}
                className="absolute top-3 left-3 z-10 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-fb-pink uppercase shadow-sm sm:top-4 sm:left-4 sm:text-xs"
              >
                {current.label}
              </Link>
            ) : null}

            {list.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => goTo(index - 1)}
                  className="absolute top-1/2 left-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-base text-fb-ink shadow-md transition hover:bg-fb-pink hover:text-white sm:left-3 sm:h-10 sm:w-10 sm:text-lg"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => goTo(index + 1)}
                  className="absolute top-1/2 right-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-base text-fb-ink shadow-md transition hover:bg-fb-pink hover:text-white sm:right-3 sm:h-10 sm:w-10 sm:text-lg"
                >
                  ›
                </button>

                <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 sm:bottom-4 sm:gap-2">
                  {list.map((slide, i) => (
                    <button
                      key={`${slide.src}-${slide.label}-dot`}
                      type="button"
                      aria-label={`Go to ${slide.label}`}
                      onClick={() => goTo(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                        i === index
                          ? "w-6 bg-fb-pink sm:w-7"
                          : "w-1.5 bg-white/80 hover:bg-fb-pink/70 sm:w-2"
                      }`}
                    />
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>

      <svg
        className="fb-hero-wave"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M0,40 C240,80 480,0 720,30 C960,60 1200,80 1440,30 L1440,80 L0,80 Z"
        />
      </svg>
    </section>
  );
}
