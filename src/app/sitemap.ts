import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { landingPageList } from "@/lib/landing-pages";
import { absoluteUrl } from "@/lib/seo";

const LEGAL_UPDATED = "2026-12-23";
const CONTENT_UPDATED = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  const landingRoutes: MetadataRoute.Sitemap = landingPageList.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.dateModified,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: CONTENT_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...landingRoutes,
    {
      url: absoluteUrl("/blog"),
      lastModified: CONTENT_UPDATED,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    ...blogRoutes,
    {
      url: absoluteUrl("/privacy"),
      lastModified: LEGAL_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified: LEGAL_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
