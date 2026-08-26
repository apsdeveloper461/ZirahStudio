import type { MetadataRoute } from "next";
import { getSiteUrl } from "./lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/account",
        "/cart",
        "/checkout",
        "/wishlist",
        "/login",
        "/register",
      ],
    },
    sitemap: `${site}/sitemap.xml`,
    host: new URL(site).host,
  };
}
