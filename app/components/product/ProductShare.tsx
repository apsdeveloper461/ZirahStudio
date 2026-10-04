"use client";

import { useEffect, useRef, useState } from "react";

type ProductShareProps = {
  name: string;
  price: number;
  onSale?: boolean;
  savePercent?: number;
};

function pageUrl() {
  if (typeof window === "undefined") return "";
  return window.location.href.split("#")[0];
}

function shareMessage({
  name,
  price,
  onSale,
  savePercent,
}: ProductShareProps) {
  const priceLine = onSale && savePercent
    ? `🔥 ${savePercent}% OFF — Rs ${price.toLocaleString("en-PK")}`
    : `Rs ${price.toLocaleString("en-PK")}`;
  return `Look what I found at ZIRAH STUDIO.\n\n${name}\n${priceLine}\n\n${pageUrl()}`;
}

export default function ProductShare(props: ProductShareProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDoc(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function share() {
    const url = pageUrl();
    const onPhone = window.matchMedia("(pointer: coarse)").matches;
    if (onPhone && navigator.share) {
      try {
        await navigator.share({
          title: props.name,
          text: `Look what I found at ZIRAH STUDIO: ${props.name}`,
          url,
        });
        return;
      } catch (err) {
        if ((err as { name?: string }).name === "AbortError") return;
      }
    }
    setOpen((value) => !value);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setOpen(true);
    }
  }

  const waHref = `https://wa.me/?text=${encodeURIComponent(shareMessage(props))}`;
  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl())}`;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label="Share product"
        aria-expanded={open}
        onClick={() => void share()}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-zirah-stone-light text-zirah-black transition hover:border-zirah-black"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
        </svg>
      </button>
      {open ? (
        <div className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-2xl border border-zirah-stone-light bg-white py-1 shadow-lg">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="block px-4 py-2.5 text-sm text-zirah-charcoal hover:bg-zirah-stone-light hover:text-zirah-black"
            onClick={() => setOpen(false)}
          >
            WhatsApp
          </a>
          <a
            href={fbHref}
            target="_blank"
            rel="noreferrer"
            className="block px-4 py-2.5 text-sm text-zirah-charcoal hover:bg-zirah-stone-light hover:text-zirah-black"
            onClick={() => setOpen(false)}
          >
            Facebook
          </a>
          <button
            type="button"
            onClick={() => void copyLink()}
            className="block w-full px-4 py-2.5 text-left text-sm text-zirah-charcoal hover:bg-zirah-stone-light hover:text-zirah-black"
          >
            {copied ? "Link copied" : "Copy link"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
