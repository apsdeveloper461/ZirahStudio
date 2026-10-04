import Link from "next/link";
import Image from "next/image";
import { fetchPublicCategories, toMenuTree } from "../lib/categories";
import { innerwearLast } from "../lib/home";
import { categoryHref } from "../lib/categories";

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
    <section className="bg-white py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-0">
        <div className="mb-10 sm:mb-16">
          <p className="zirah-fade-up text-[10px] font-bold tracking-[0.2em] text-zirah-graphite uppercase">
            Collections
          </p>
          <h2 className="zirah-fade-up zirah-fade-up-delay-1 mt-2 font-primary text-4xl font-medium tracking-tight text-zirah-ink sm:text-6xl md:text-7xl">
            SHOP BY CATEGORY
          </h2>
        </div>

        {items.length === 0 ? (
          <p className="mt-10 text-sm text-zirah-graphite">
            New collections are on the way.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {items.map((category, index) => (
              <Link
                key={category.slug}
                href={categoryHref(category.slug)}
                className={`group relative overflow-hidden bg-zirah-stone-light ${
                  index % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/5] sm:mt-12"
                }`}
              >
                {category.image && (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                )}
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-primary text-3xl font-medium tracking-wide">
                    {category.name}
                  </h3>
                  <span className="mt-2 inline-flex items-center text-[10px] font-bold tracking-[0.15em] uppercase">
                    Explore &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
