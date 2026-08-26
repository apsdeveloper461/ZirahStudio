import CategoryCarousel from "./CategoryCarousel";
import { fetchPublicCategories, toMenuTree } from "../lib/categories";
import { innerwearLast } from "../lib/home";

export default async function ShopByCategory() {
  const items = innerwearLast(
    toMenuTree(await fetchPublicCategories())
      .filter((item) => item)
      .map((item) => ({
        name: item.name,
        slug: item.slug,
        image: item.image,
      })),
  );

  return (
    <section className="bg-white py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-0">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            Shop by category
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            All the Pretty Things You Love
          </h2>
        </div>

        {items.length === 0 ? (
          <p className="mt-10 text-center text-sm text-fb-mute">
            Categories will show here after the admin adds them.
          </p>
        ) : (
          <CategoryCarousel items={items} />
        )}
      </div>
    </section>
  );
}
