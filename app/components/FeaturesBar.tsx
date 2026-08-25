const features = [
  {
    title: "Many Categories",
    text: "Innerwear to home",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 6h7v12H4V6zm9 0h7v5h-7V6zm0 7h7v5h-7v-5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Premium Quality",
    text: "Picked for everyday life",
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
    title: "Nationwide",
    text: "Delivered across Pakistan",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M3 7h11v10H3V7zm11 3h4l3 3v4h-7v-7z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="7.5" cy="18.5" r="1.5" fill="currentColor" />
        <circle cx="17.5" cy="18.5" r="1.5" fill="currentColor" />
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
