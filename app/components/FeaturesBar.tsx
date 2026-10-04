export default function FeaturesBar() {
  const text = "BUILT FOR MOTION — ZIRAH STUDIO — ";
  const repeatedText = Array(10).fill(text).join("");

  return (
    <section className="relative flex overflow-hidden border-b border-zirah-stone-light bg-white py-3 sm:py-4">
      <div className="flex animate-[marquee_40s_linear_infinite] whitespace-nowrap">
        <span className="mx-4 text-xs font-bold tracking-[0.2em] text-zirah-graphite sm:text-sm">
          {repeatedText}
        </span>
        <span className="mx-4 text-xs font-bold tracking-[0.2em] text-zirah-graphite sm:text-sm">
          {repeatedText}
        </span>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `
      }} />
    </section>
  );
}
