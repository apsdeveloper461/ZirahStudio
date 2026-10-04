const features = [
  { title: "Premium Quality", text: "Finest fabric for you" },
  { title: "Perfect Fit", text: "Comfort in every size" },
  { title: "Secure Shopping", text: "100% safe & secure" },
  { title: "Easy Returns", text: "Hassle free returns" },
  { title: "Premium Packaging", text: "Quality & safe delivery" },
];

export default function ShopFeatures() {
  return (
    <section className="border-y border-zirah-stone-light bg-white py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
          {features.map((item) => (
            <div
              key={item.title}
              className="w-[42%] shrink-0 text-center sm:w-auto sm:shrink"
            >
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-zirah-stone-light text-zirah-black">
                ✦
              </div>
              <h3 className="text-[11px] font-bold tracking-[0.12em] text-zirah-ink uppercase sm:text-xs">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-zirah-graphite">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
