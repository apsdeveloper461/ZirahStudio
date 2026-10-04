"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How can I place an order?",
    a: "Browse Shop, open a product, choose size/color, then tap Add to Cart or Buy Now.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We support Visa, Mastercard, JazzCash, EasyPaisa and other secure checkout options.",
  },
  {
    q: "How long does shipping take?",
    a: "Most orders deliver within 2–5 working days, depending on your city.",
  },
  {
    q: "What is your return policy?",
    a: "Enjoy free return and exchange within 7 days on eligible products.",
  },
  {
    q: "How can I track my order?",
    a: "After shipping, you will receive tracking details on your email/WhatsApp.",
  },
  {
    q: "How do I know my size?",
    a: "Check the size chart on each product, or contact us for personal help.",
  },
];

export default function ContactFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div
            key={item.q}
            className="rounded-2xl border border-zirah-stone-light bg-zirah-stone-light/40"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
            >
              <span className="text-sm font-semibold text-zirah-ink">{item.q}</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-zirah-black">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="border-t border-zirah-stone-light px-4 py-3 text-sm leading-relaxed text-zirah-graphite">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
