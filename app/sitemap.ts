import type { MetadataRoute } from "next";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { occasions } from "@/data/navigation";
import { aboutChapters } from "@/data/about";
import { journalArticles, journalCategories } from "@/data/journal";
import { SITE } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/sarees",
    "/collections",
    "/about",
    ...aboutChapters.map((chapter) => chapter.href),
    "/journal",
    ...journalCategories.map((category) => `/journal/category/${category.slug}`),
    ...journalArticles.map((article) => `/journal/${article.slug}`),
    "/heritage",
    "/contact",
    "/faq",
    "/shipping",
    "/returns",
    "/privacy",
    "/terms",
    "/wishlist",
    "/bag",
    "/checkout",
    "/account",
    "/search",
    "/track-order",
    "/bulk-order",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...collections.map((collection) => ({
      url: `${SITE.url}/collections/${collection.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${SITE.url}/products/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...occasions.map((occasion) => ({
      url: `${SITE.url}${occasion.href}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
