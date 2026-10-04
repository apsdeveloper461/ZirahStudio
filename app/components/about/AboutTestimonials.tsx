"use client";

import { useState } from "react";

const testimonials = [
  {
    text: "The softest activewear I have owned. Fit is honest and packaging was premium.",
    name: "Ayesha Khan",
    place: "Lahore, Pakistan",
    initials: "A",
  },
  {
    text: "Beautiful sets and real comfort. Finally found everyday pieces I love.",
    name: "Sara Malik",
    place: "Karachi, Pakistan",
    initials: "S",
  },
  {
    text: "Quality feels premium. Size guide helped me get the perfect fit first try.",
    name: "Hira Raza",
    place: "Islamabad, Pakistan",
    initials: "H",
  },
  {
    text: "Customer support was kind and quick. The fabric feels gentle all day.",
    name: "Mariam Ali",
    place: "Multan, Pakistan",
    initials: "M",
  },
];

export default function AboutTestimonials() {
  const [index, setIndex] = useState(0);
  const visible = [
    testimonials[index % testimonials.length],
    testimonials[(index + 1) % testimonials.length],
    testimonials[(index + 2) % testimonials.length],
  ];

  return (
    <div className="relative">
      <div className="grid gap-5 md:grid-cols-3">
        {visible.map((item) => (
          <article
            key={`${item.name}-${index}`}
            className="rounded-2xl border border-zirah-stone-light bg-white p-6 shadow-sm"
          >
            <p className="text-3xl leading-none text-zirah-black">&ldquo;</p>
            <p className="mt-2 text-sm leading-relaxed text-zirah-graphite">{item.text}</p>
            <p className="mt-4 text-xs text-zirah-black">★★★★★</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-zirah-black text-sm font-semibold text-white">
                {item.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-zirah-ink">{item.name}</p>
                <p className="text-xs text-zirah-graphite">{item.place}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous"
          onClick={() =>
            setIndex((v) => (v - 1 + testimonials.length) % testimonials.length)
          }
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zirah-stone-light bg-white text-zirah-ink hover:border-zirah-black hover:text-zirah-black"
        >
          ‹
        </button>
        <div className="flex gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-label={`Go to ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index % testimonials.length
                  ? "w-6 bg-zirah-black"
                  : "w-2 bg-zirah-stone-light"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next"
          onClick={() => setIndex((v) => (v + 1) % testimonials.length)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zirah-stone-light bg-white text-zirah-ink hover:border-zirah-black hover:text-zirah-black"
        >
          ›
        </button>
      </div>
    </div>
  );
}
