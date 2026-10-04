"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ShopWorld } from "../lib/home";

export default function ShopWorldCard({ world }: { world: ShopWorld }) {
  const list = world.images.length ? world.images : ["/home/hero-home.png"];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || list.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % list.length);
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, list.length]);

  return (
    <Link
      href={world.href}
      className="group relative min-h-[280px] overflow-hidden rounded-2xl shadow-sm sm:min-h-[340px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {list.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={world.title}
          fill
          className={`object-cover transition duration-500 ${
            i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        <p className="text-[10px] font-bold tracking-[0.18em] text-fb-pink-soft uppercase">
          ZIRAH STUDIO
        </p>
        <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl">
          {world.title}
        </h3>
        <p className="mt-1 text-sm text-white/80">{world.text}</p>
        {world.tags.length ? (
          <p className="mt-3 text-[11px] tracking-wide text-white/70">
            {world.tags.join(" · ")}
          </p>
        ) : null}
        <span className="mt-4 inline-flex text-xs font-bold tracking-[0.14em] uppercase">
          Shop now →
        </span>
      </div>
    </Link>
  );
}
