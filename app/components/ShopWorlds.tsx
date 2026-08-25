import ShopWorldCard from "./ShopWorldCard";
import { fetchPublicCategories, toMenuTree } from "../lib/categories";
import { buildShopWorlds } from "../lib/home";

export default async function ShopWorlds() {
  const worlds = buildShopWorlds(
    toMenuTree(await fetchPublicCategories()).filter((item) => item),
  );

  return (
    <section className="bg-fb-pink-mist px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-fb-pink uppercase sm:text-xs">
            More than innerwear
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-medium text-fb-ink sm:text-4xl md:text-5xl">
            Shop Every Side of You
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-fb-mute sm:text-base">
            Innerwear, beauty, hair, electronics, kitchen and home — all in one
            place.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {worlds.map((world) => (
            <ShopWorldCard key={world.id} world={world} />
          ))}
        </div>
      </div>
    </section>
  );
}
