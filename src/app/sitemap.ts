import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getPublishedPosts } from "@/lib/blog";

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "yearly" },
  { path: "/portfolio", priority: 0.9, changeFrequency: "monthly" },
  { path: "/skills", priority: 0.6, changeFrequency: "monthly" },
  { path: "/roadmap", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/certificates", priority: 0.6, changeFrequency: "monthly" },
  { path: "/cv", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticEntries = pages.map((page) => ({
    url: new URL(page.path, site.url).toString(),
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const postEntries = getPublishedPosts().map((post) => ({
    url: new URL(`/blog/${post.slug}`, site.url).toString(),
    lastModified: new Date(`${post.updated ?? post.date}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...postEntries];
}
