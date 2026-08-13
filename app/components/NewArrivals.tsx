import Image from "next/image";
import Link from "next/link";
import { products } from "../data/products";

const arrivals = products.slice(0, 5);

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

export default function NewArrivals() {
  return (
    <section className="bg-fb-pink-mist py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-0">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            New arrivals
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            Just For You
          </h2>
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
          {arrivals.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group w-[68%] min-w-[220px] shrink-0 overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md sm:w-auto sm:min-w-0 sm:shrink"
            >
              <div className="relative aspect-[4/5] bg-fb-cream">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 70vw, (max-width: 1024px) 50vw, 20vw"
                />
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-fb-pink shadow-sm">
                  ♥
                </span>
              </div>
              <div className="p-3.5">
                <h3 className="text-sm font-semibold text-fb-ink">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs text-fb-pink">
                  ★★★★★{" "}
                  <span className="text-fb-mute">({product.reviews})</span>
                </p>
                <p className="mt-2 text-sm font-bold text-fb-ink">
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href="/collections?filter=new"
            className="inline-flex h-11 w-full max-w-xs items-center justify-center rounded-md bg-fb-pink px-8 text-xs font-bold tracking-[0.16em] text-white uppercase transition hover:bg-fb-pink-deep sm:h-12 sm:w-auto"
          >
            View all products
          </Link>
        </div>
      </div>
    </section>
  );
}
