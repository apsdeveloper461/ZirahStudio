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
    name: "Bras",
    slug: "bras",
    image: "/home/category-bras.png",
    blurb: "Soft support for every day",
    description: "Comfort, support & style for every occasion.",
    cta: "Shop Bras",
    subs: [
      { name: "T-Shirt Bras", slug: "t-shirt-bras" },
      { name: "Padded Bras", slug: "padded-bras" },
      { name: "Non-Padded Bras", slug: "non-padded-bras" },
      { name: "Lace Bras", slug: "lace-bras" },
      { name: "Wireless Bras", slug: "wireless-bras" },
    ],
  },
  {
    name: "Panties",
    slug: "panties",
    image: "/home/category-panties.png",
    blurb: "Everyday soft & seamless",
    description: "Soft everyday styles for all-day ease.",
    cta: "Shop Panties",
    subs: [
      { name: "Briefs", slug: "briefs" },
      { name: "Bikini", slug: "bikini" },
      { name: "High-Waist", slug: "high-waist" },
      { name: "Seamless", slug: "seamless" },
      { name: "Lace Panties", slug: "lace-panties" },
    ],
  },
  {
    name: "Lingerie Sets",
    slug: "lingerie-sets",
    image: "/home/category-sets.png",
    blurb: "Pretty pairs that match",
    description: "Matching sets that feel pretty and easy.",
    cta: "Shop Sets",
    subs: [
      { name: "Bra & Panty Sets", slug: "bra-panty-sets" },
      { name: "Lace Sets", slug: "lace-sets" },
      { name: "Everyday Sets", slug: "everyday-sets" },
    ],
  },
  {
    name: "Shapewear",
    slug: "shapewear",
    image: "/home/category-shapewear.png",
    blurb: "Gentle smooth & hold",
    description: "Gentle shape and smooth comfort under clothes.",
    cta: "Shop Shapewear",
    subs: [
      { name: "Tummy Control", slug: "tummy-control" },
      { name: "Shaping Shorts", slug: "shaping-shorts" },
      { name: "Shaping Bodysuits", slug: "shaping-bodysuits" },
    ],
  },
];

export function categoryHref(categorySlug: string, subSlug?: string) {
  const params = new URLSearchParams();
  params.set("category", categorySlug);
  if (subSlug) params.set("sub", subSlug);
  return `/collections?${params.toString()}`;
}
