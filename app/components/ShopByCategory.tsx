import Link from "next/link";
import { categoryHref, fetchPublicCategories, toMenuTree } from "../lib/categories";

export default async function ShopByCategory() {
  const items = toMenuTree(await fetchPublicCategories()).filter(
    (item) => item,
  );

  return (
    <section className="bg-white py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-0">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            Shop by category
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            Find What You Love
          </h2>
        </div>

        {items.length === 0 ? (
          <p className="mt-10 text-center text-sm text-fb-mute">
            Categories will show here after the admin adds them.
          </p>
        ) : (
          <div className="mt-8 flex gap-4 overflow-x-auto pb-2 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-6 lg:gap-5">
            {items.map((category) => (
              <Link
                key={category.slug}
                href={categoryHref(category.slug)}
                className="group flex w-[30%] min-w-[108px] shrink-0 flex-col items-center text-center sm:w-auto sm:min-w-0 sm:shrink"
              >
                <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-fb-pink-wash bg-fb-pink-wash text-2xl font-bold text-fb-pink shadow-sm transition group-hover:border-fb-pink sm:h-28 sm:w-28 sm:text-3xl lg:h-32 lg:w-32">
                  {category.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    category.name.slice(0, 1)
                  )}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-fb-ink">
                  {category.name}
                </h3>
                <span className="mt-1 text-[10px] font-semibold tracking-wide text-fb-pink uppercase sm:text-xs">
                  Shop now →
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
