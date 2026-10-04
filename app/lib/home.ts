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

const INNERWEAR_RE =
  /\b(bras?|pant(y|ies)|lingerie|shapewear|sleepwear|nightwear|nightdress|innerwear|sports\s*bras?)\b/i;

function isInnerwearLead(item: {
  name?: string;
  slug?: string;
  label?: string;
  href?: string;
}) {
  const name = (item.name || item.label || "").trim();
  const slug = (item.slug || "").trim().replace(/-/g, " ");
  const href = decodeURIComponent(item.href || "");
  return (
    INNERWEAR_RE.test(name) ||
    INNERWEAR_RE.test(slug) ||
    /[?&]category=(bras|panties|lingerie-sets|shapewear|sleepwear|sports-bras)(?:&|$)/i.test(
      href,
    )
  );
}

export function innerwearLast<
  T extends { name?: string; slug?: string; label?: string; href?: string },
>(items: T[]): T[] {
  const last: T[] = [];
  const rest: T[] = [];
  for (const item of items) {
    if (isInnerwearLead(item)) last.push(item);
    else rest.push(item);
  }
  return [...rest, ...last];
}

function capHeroSlides(slides: HeroSlide[], max = 8): HeroSlide[] {
  const last = slides.filter(isInnerwearLead);
  const rest = slides.filter((item) => !isInnerwearLead(item));
  return [...rest.slice(0, Math.max(0, max - last.length)), ...last];
}

export function buildHeroSlides(categories: CategoryMenuItem[]): HeroSlide[] {
  const fromCats = categories
    .filter((item) => item.banner || item.image)
    .map((item) => ({
      src: item.banner || item.image,
      alt: item.name,
      label: item.name,
      href: categoryHref(item.slug),
    }));

  return capHeroSlides(fromCats);
}

export function buildShopWorlds(categories: CategoryMenuItem[]): ShopWorld[] {
  return categories.map((category) => ({
    id: category.slug,
    title: category.name,
    text: category.blurb,
    images: [category.image || category.banner].filter(Boolean),
    href: categoryHref(category.slug),
    tags: category.subs.slice(0, 4).map((item) => item.name),
  }));
}
