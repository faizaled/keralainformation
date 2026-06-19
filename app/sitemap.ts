import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { articles } from "@/lib/articles";

const baseUrl = "https://keralainformation.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/disclaimer",
  ];

  const categoryPages = categories.map(
    (category) => `/categories/${category.slug}`,
  );

  const servicePages = articles.map(
    (article) => `/services/${article.slug}`,
  );

  return [...staticPages, ...categoryPages, ...servicePages].map((url) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: url === "" ? 1 : 0.8,
  }));
}