export type ShopFilterItem = {
  name: string;
  slug: string;
  href: string;
  blurb: string;
  badge?: string;
};

export const shopFilters: ShopFilterItem[] = [
  {
    name: "New Arrivals",
    slug: "new",
    href: "/collections?filter=new",
    blurb: "Discover our latest styles.",
    badge: "NEW",
  },
  {
    name: "Best Sellers",
    slug: "best-sellers",
    href: "/collections?filter=best-sellers",
    blurb: "Customer favorites you'll love.",
  },
  {
    name: "Sale",
    slug: "sale",
    href: "/collections?filter=sale",
    blurb: "Great deals on premium pieces.",
    badge: "SALE",
  },
  {
    name: "All Products",
    slug: "all",
    href: "/collections",
    blurb: "Browse our full collection.",
  },
];
