import Link from "next/link";
import { fetchPublicProducts } from "../lib/products";
import type { Product } from "../data/products";
import HomeProductCard from "./product/HomeProductCard";

function mixByCategory(products: Product[], limit = 10) {
  const buckets = new Map<string, Product[]>();
  for (const product of products) {
    const key = product.parentCategory || product.category || "Shop";
    const list = buckets.get(key) || [];
    list.push(product);
    buckets.set(key, list);
  }

  const keys = [...buckets.keys()];
  const mixed: Product[] = [];
  let i = 0;
  while (mixed.length < limit && keys.length) {
    const key = keys[i % keys.length];
    const next = buckets.get(key)?.shift();
    if (next) mixed.push(next);
    if (!buckets.get(key)?.length) {
      keys.splice(keys.indexOf(key), 1);
      if (!keys.length) break;
      i = i % keys.length;
      continue;
    }
    i += 1;
  }
  return mixed;
}

export default async function NewArrivals() {
  const products = await fetchPublicProducts();
  const arrivals = products.filter((item) => item.isNew);
  const source = arrivals.length ? arrivals : products;
  const list = mixByCategory(source, 10);

  if (!list.length) return null;

  return (
    <section className="bg-white py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-0">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            New arrivals
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            New arrivals. Made to move.
          </h2>
        </div>

        <div className="mt-8 flex gap-2.5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
          {list.map((product) => (
            <HomeProductCard key={product.id} product={product} />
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
