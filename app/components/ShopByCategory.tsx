import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Bras", href: "/categories", image: "/home/category-bras.png" },
  { name: "Panties", href: "/categories", image: "/home/category-panties.png" },
  { name: "Lingerie Sets", href: "/categories", image: "/home/category-sets.png" },
  { name: "Sports Bras", href: "/categories", image: "/home/category-sports.png" },
  { name: "Shapewear", href: "/categories", image: "/home/category-shapewear.png" },
  { name: "Sleepwear", href: "/categories", image: "/home/category-nightwear.png" },
];

export default function ShopByCategory() {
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

        <div className="mt-8 flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-6 lg:gap-5 [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group flex w-[30%] min-w-[108px] shrink-0 flex-col items-center text-center sm:w-auto sm:min-w-0 sm:shrink"
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-fb-pink-wash shadow-sm transition group-hover:border-fb-pink sm:h-28 sm:w-28 lg:h-32 lg:w-32">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="128px"
                />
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
      </div>
    </section>
  );
}
