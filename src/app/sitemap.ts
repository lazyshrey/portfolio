import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blogs-server";

const SITE_URL = "https://lazyshrey.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts();
  const buildDate = new Date("2026-12-10");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/experience`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/connect`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => {
    const parsedDate = post.publishedAt
      ? new Date(post.publishedAt)
      : buildDate;
    const lastModified = Number.isNaN(parsedDate.getTime())
      ? buildDate
      : parsedDate;

    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    };
  });

  return [...staticRoutes, ...blogRoutes];
}
