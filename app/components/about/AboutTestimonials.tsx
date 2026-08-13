"use client";

import { useState } from "react";

const testimonials = [
  {
    text: "The softest bras I have owned. Fit is honest and packaging was discreet.",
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
            className="rounded-2xl border border-fb-line bg-white p-6 shadow-sm"
          >
            <p className="text-3xl leading-none text-fb-pink">&ldquo;</p>
            <p className="mt-2 text-sm leading-relaxed text-fb-mute">{item.text}</p>
            <p className="mt-4 text-xs text-fb-pink">★★★★★</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-fb-pink text-sm font-semibold text-white">
                {item.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-fb-ink">{item.name}</p>
                <p className="text-xs text-fb-mute">{item.place}</p>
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
          className="flex h-9 w-9 items-center justify-center rounded-full border border-fb-line bg-white text-fb-ink hover:border-fb-pink hover:text-fb-pink"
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
                  ? "w-6 bg-fb-pink"
                  : "w-2 bg-fb-line"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next"
          onClick={() => setIndex((v) => (v + 1) % testimonials.length)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-fb-line bg-white text-fb-ink hover:border-fb-pink hover:text-fb-pink"
        >
          ›
        </button>
      </div>
    </div>
  );
}
