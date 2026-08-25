const testimonials = [
  {
    name: "Ayesha K.",
    text: "Soft bras, honest fit, and I also ordered face care in the same checkout. One shop is so easy.",
    initials: "A",
  },
  {
    name: "Sara M.",
    text: "Beauty products arrived well packed. Packaging is neat for innerwear and makeup both.",
    initials: "S",
  },
  {
    name: "Hira R.",
    text: "Kitchen tools look as pretty as the photos. I shop innerwear and home stuff here now.",
    initials: "H",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            What our customers say
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            Real Women. Real Love.
          </h2>
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-10 sm:grid sm:grid-cols-1 sm:gap-5 sm:overflow-visible sm:pb-0 md:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="w-[85%] min-w-[260px] shrink-0 rounded-2xl border border-fb-line bg-fb-pink-mist/60 p-5 sm:w-auto sm:min-w-0 sm:shrink sm:p-6"
            >
              <p className="text-3xl leading-none text-fb-pink">&ldquo;</p>
              <p className="mt-2 text-sm leading-relaxed text-fb-mute">{item.text}</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-fb-pink text-sm font-semibold text-white">
                  {item.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-fb-ink">{item.name}</p>
                  <p className="text-xs text-fb-pink">★★★★★</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
