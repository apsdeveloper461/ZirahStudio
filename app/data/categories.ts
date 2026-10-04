export type SubCategory = {
  name: string;
  slug: string;
};

export type CategoryMenuItem = {
  name: string;
  slug: string;
  image: string;
  blurb: string;
  description: string;
  cta: string;
  subs: SubCategory[];
};

export const categoryMenu: CategoryMenuItem[] = [
  {
    name: "Tops",
    slug: "tops",
    image: "/home/category-bras.png",
    blurb: "Support for every workout",
    description: "Comfort, support & style for every session.",
    cta: "Shop Tops",
    subs: [
      { name: "Sports Bras", slug: "sports-bras" },
      { name: "T-Shirts", slug: "t-shirts" },
      { name: "Tank Tops", slug: "tank-tops" },
      { name: "Long Sleeves", slug: "long-sleeves" },
      { name: "Hoodies", slug: "hoodies" },
    ],
  },
  {
    name: "Bottoms",
    slug: "bottoms",
    image: "/home/category-sets.png",
    blurb: "Everyday soft & seamless",
    description: "Soft everyday styles for all-day ease.",
    cta: "Shop Bottoms",
    subs: [
      { name: "Leggings", slug: "leggings" },
      { name: "Shorts", slug: "shorts" },
      { name: "Joggers", slug: "joggers" },
      { name: "Sweatpants", slug: "sweatpants" },
      { name: "Seamless", slug: "seamless" },
    ],
  },
  {
    name: "Sets",
    slug: "sets",
    image: "/home/category-sets.png",
    blurb: "Pairs that match perfectly",
    description: "Matching sets that feel pretty and easy.",
    cta: "Shop Sets",
    subs: [
      { name: "Workout Sets", slug: "workout-sets" },
      { name: "Lounge Sets", slug: "lounge-sets" },
      { name: "Tracksuits", slug: "tracksuits" },
    ],
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "/home/category-shapewear.png",
    blurb: "Essentials for your workout",
    description: "Everything you need to perform your best.",
    cta: "Shop Accessories",
    subs: [
      { name: "Gym Bags", slug: "gym-bags" },
      { name: "Socks", slug: "socks" },
      { name: "Caps", slug: "caps" },
    ],
  },
];

export function categoryHref(categorySlug: string, subSlug?: string) {
  const params = new URLSearchParams();
  params.set("category", categorySlug);
  if (subSlug) params.set("sub", subSlug);
  return `/collections?${params.toString()}`;
}
