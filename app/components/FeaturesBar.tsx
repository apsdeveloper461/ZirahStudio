const features = [
  {
    title: "Premium Quality",
    text: "Finest fabric for you",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3c2 3 6 4 6 8a6 6 0 11-12 0c0-4 4-5 6-8z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    title: "Perfect Fit",
    text: "Comfort in every size",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 10c2-3 4-4 8-4s6 1 8 4l-2 8H6l-2-8z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "All Day Comfort",
    text: "Light, soft & breathable",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 20c4-3 7-6 7-10a7 7 0 10-14 0c0 4 3 7 7 10z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    title: "Secure Shopping",
    text: "100% safe & secure",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Easy Returns",
    text: "Hassle-free returns",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 7H3v4M3 11a9 9 0 101.5-5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function FeaturesBar() {
  return (
    <section className="border-b border-fb-line bg-white py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5 lg:gap-4 [&::-webkit-scrollbar]:hidden">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex w-[42%] shrink-0 flex-col items-center text-center sm:w-auto sm:shrink"
            >
              <div className="mb-2 text-fb-pink">{feature.icon}</div>
              <h3 className="text-sm font-semibold text-fb-ink">{feature.title}</h3>
              <p className="mt-1 text-xs text-fb-mute">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
