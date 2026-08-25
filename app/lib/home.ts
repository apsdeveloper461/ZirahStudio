import { categoryHref, type CategoryMenuItem } from "./categories";

export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
  href: string;
};

export type ShopWorld = {
  id: string;
  title: string;
  text: string;
  images: string[];
  href: string;
  tags: string[];
};

const FALLBACK_SLIDES: HeroSlide[] = [
  {
    src: "/home/hero-slide-2.png",
    alt: "Innerwear collection",
    label: "Innerwear",
    href: "/collections?category=bras",
  },
  {
    src: "/home/hero-beauty.png",
    alt: "Beauty essentials",
    label: "Beauty",
    href: "/collections?category=beauty",
  },
  {
    src: "/home/hero-hair.png",
    alt: "Hair care",
    label: "Hair Care",
    href: "/collections?category=hair-care",
  },
  {
    src: "/home/hero-face.png",
    alt: "Face care",
    label: "Face Care",
    href: "/collections?category=face-care",
  },
  {
    src: "/home/hero-electronics.png",
    alt: "Beauty electronics",
    label: "Electronics",
    href: "/collections?category=electronics",
  },
  {
    src: "/home/hero-kitchen.png",
    alt: "Kitchen essentials",
    label: "Kitchen",
    href: "/collections?category=kitchen",
  },
  {
    src: "/home/hero-home.png",
    alt: "Home essentials",
    label: "Home",
    href: "/collections?category=home",
  },
];

const WORLD_DEFS = [
  {
    id: "innerwear",
    title: "Innerwear",
    text: "Soft bras, sets and shapewear made for you",
    fallbackImages: [
      "/home/product-set-1.png",
      "/home/product-bra-1.png",
      "/home/category-bras.png",
      "/home/category-shapewear.png",
    ],
    fallbackHref: "/collections?category=bras",
    test: /bra|panty|lingerie|shapewear|sleep|nightwear/i,
  },
  {
    id: "beauty",
    title: "Beauty & Care",
    text: "Makeup, hair and skin that help you glow",
    fallbackImages: [
      "/home/hero-beauty.png",
      "/home/hero-hair.png",
      "/home/hero-face.png",
    ],
    fallbackHref: "/collections?category=beauty",
    test: /beauty|hair|face|skin|makeup/i,
  },
  {
    id: "lifestyle",
    title: "Home & Lifestyle",
    text: "Pretty picks for kitchen, gadgets and home",
    fallbackImages: [
      "/home/hero-home.png",
      "/home/hero-kitchen.png",
      "/home/hero-electronics.png",
    ],
    fallbackHref: "/collections?category=home",
    test: /electron|kitchen|home|lifestyle|gadget/i,
  },
] as const;

export function buildHeroSlides(categories: CategoryMenuItem[]): HeroSlide[] {
  const fromCats = categories
    .filter((item) => item.banner || item.image)
    .map((item) => ({
      src: item.banner || item.image,
      alt: item.name,
      label: item.name,
      href: categoryHref(item.slug),
    }));

  if (fromCats.length >= 6) return fromCats.slice(0, 8);

  const used = new Set(fromCats.map((item) => item.label.toLowerCase()));
  const extras = FALLBACK_SLIDES.filter(
    (item) => !used.has(item.label.toLowerCase()),
  );
  return [...fromCats, ...extras].slice(0, 8);
}

export function buildShopWorlds(categories: CategoryMenuItem[]): ShopWorld[] {
  return WORLD_DEFS.map((world) => {
    const matches = categories.filter(
      (item) => world.test.test(item.slug) || world.test.test(item.name),
    );
    const images = [...world.fallbackImages];
    const first = matches[0];
    return {
      id: world.id,
      title: world.title,
      text: world.text,
      images,
      href: first ? categoryHref(first.slug) : world.fallbackHref,
      tags: matches.slice(0, 4).map((item) => item.name),
    };
  });
}
