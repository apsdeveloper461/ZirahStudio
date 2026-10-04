"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroSlide } from "../lib/home";

export default function HomeHero({ slides }: { slides?: HeroSlide[] }) {
  const list = slides || [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (list.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % list.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [list.length]);

  const current = list[index] || list[0];

  return (
    <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-zirah-black sm:h-[90vh]">
      {list.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100 z-0" : "opacity-0 -z-10"
          }`}
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src={slide.src}
            alt={slide.alt || "Zirah Studio Campaign"}
            fill
            priority={i === 0}
            className={`object-cover object-center transition-transform duration-[10s] ease-out ${
              i === index ? "scale-105" : "scale-100"
            }`}
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center">
        <p className="zirah-fade-up text-[12px] font-bold tracking-[0.3em] text-white/90 uppercase sm:text-sm">
          ZIRAH STUDIO
        </p>
        <h1 className="zirah-fade-up zirah-fade-up-delay-1 mt-4 font-primary text-[3.5rem] leading-[0.9] font-medium tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[140px]">
          BUILT FOR <br />
          <span className="text-white italic">MOTION.</span>
        </h1>
        
        <div className="zirah-fade-up zirah-fade-up-delay-2 mt-10">
          <Link
            href="/collections"
            className="group relative inline-flex h-12 sm:h-14 items-center justify-center overflow-hidden bg-white px-8 text-[13px] font-bold tracking-[0.15em] text-zirah-black uppercase transition-all hover:scale-105"
          >
            <span className="relative z-10 transition-colors group-hover:text-white">Shop Collection</span>
            <div className="absolute inset-0 -translate-x-full bg-zirah-black transition-transform duration-300 ease-out group-hover:translate-x-0" />
          </Link>
        </div>
      </div>

      {list.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3 sm:bottom-10">
          {list.map((slide, i) => (
            <button
              key={`${slide.src}-dot`}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1 transition-all duration-500 ${
                i === index ? "w-12 bg-white" : "w-6 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
