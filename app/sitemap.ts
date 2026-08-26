import type { MetadataRoute } from "next";
import { getApiUrl } from "./lib/api-url";
import {
  categoryHref,
  fetchPublicCategories,
  toMenuTree,
} from "./lib/categories";
import { getSiteUrl } from "./lib/site-url";

export const dynamic = "force-dynamic";

const STATIC_PAGES: {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/collections", changeFrequency: "daily", priority: 0.9 },
  { path: "/categories", changeFrequency: "weekly", priority: 0.8 },
  { path: "/shop", changeFrequency: "daily", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.5 },
  { path: "/our-story", changeFrequency: "monthly", priority: 0.4 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.5 },
  { path: "/shipping", changeFrequency: "monthly", priority: 0.4 },
  { path: "/returns", changeFrequency: "monthly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

type SitemapProduct = {
  slug?: string;
  id?: string;
  created_at?: string;
  image_url?: string | null;
  images?: string[];
};

async function fetchSitemapProducts(): Promise<SitemapProduct[]> {
  try {
    const res = await fetch(`${getApiUrl()}/api/products?status=Active`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { items?: SitemapProduct[] };
    return body.items ?? [];
  } catch {
    return [];
  }
}

function absoluteImage(src?: string | null) {
  if (!src) return "";
  if (src.startsWith("https://") || src.startsWith("http://")) return src;
  return "";
}

function xmlUrl(url: string) {
  return url.replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const now = new Date();

  const [categories, products] = await Promise.all([
    fetchPublicCategories(),
    fetchSitemapProducts(),
  ]);

  const pages: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: xmlUrl(`${site}${page.path}`),
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const categoryPages: MetadataRoute.Sitemap = toMenuTree(categories).flatMap(
    (parent) => [
      {
        url: xmlUrl(`${site}${categoryHref(parent.slug)}`),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      },
      ...parent.subs.map((sub) => ({
        url: xmlUrl(`${site}${categoryHref(parent.slug, sub.slug)}`),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ],
  );

  const productPages: MetadataRoute.Sitemap = products
    .map((item) => {
      const slug = String(item.slug || item.id || "").replace(/^\/+|\/+$/g, "");
      if (!slug) return null;
      const image = absoluteImage(item.image_url || item.images?.[0]);
      return {
        url: xmlUrl(`${site}/products/${slug}`),
        lastModified: item.created_at ? new Date(item.created_at) : now,
        changeFrequency: "weekly" as const,
        priority: 0.9,
        ...(image ? { images: [xmlUrl(image)] } : {}),
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return [...pages, ...categoryPages, ...productPages];
}
