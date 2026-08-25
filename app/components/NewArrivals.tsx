import Image from "next/image";
import Link from "next/link";
import { fetchPublicProducts } from "../lib/products";
import type { Product } from "../data/products";
import WishlistHeart from "./shop/WishlistHeart";

function formatPrice(price: number) {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

function mixByCategory(products: Product[], limit = 8) {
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
  const list = mixByCategory(source, 8);

  if (!list.length) return null;

  return (
    <section className="bg-white py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-0">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            New arrivals
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            Fresh Across Every Aisle
          </h2>
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {list.map((product) => (
            <article
              key={product.id}
              className="group w-[68%] min-w-[220px] shrink-0 overflow-hidden rounded-xl border border-fb-line bg-white shadow-sm transition hover:shadow-md sm:w-auto sm:min-w-0 sm:shrink"
            >
              <div className="relative aspect-[4/5] bg-fb-cream">
                <Link href={`/products/${product.id}`} className="absolute inset-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 70vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </Link>
                <WishlistHeart
                  product={product}
                  className="absolute top-3 right-3 z-10 h-11 w-11"
                />
              </div>
              <Link href={`/products/${product.id}`} className="block p-3.5">
                <p className="text-[10px] font-bold tracking-[0.14em] text-fb-pink uppercase">
                  {product.parentCategory || product.category}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-fb-ink">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm font-bold text-fb-ink">
                  {formatPrice(product.salePrice || product.price)}
                </p>
              </Link>
            </article>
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

