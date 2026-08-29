import { fetchPublicProducts, pickRandomHomeReviews } from "../lib/products";
import TestimonialsCarousel from "./TestimonialsCarousel";

export default async function Testimonials() {
  const products = await fetchPublicProducts();
  const reviews = pickRandomHomeReviews(products, 15);
  if (!reviews.length) return null;

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fff,#fff7fa_40%,#fff)] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="pointer-events-none absolute top-8 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-fb-pink/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            What our customers say
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            Real Women. Real Love.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-fb-mute">
            {reviews.length} recent reviews from shoppers across our products.
          </p>
        </div>
        <TestimonialsCarousel reviews={reviews} />
      </div>
    </section>
  );
}
