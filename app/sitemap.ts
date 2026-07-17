import type { MetadataRoute } from "next";

import { getAcademicMenuItems } from "@/data/academics";
import { getPublishedBlogPostsForSchool } from "@/lib/blog";
import { isBlogEnabledForSchool } from "@/lib/blog-shared";
import { getSchoolContext } from "@/lib/getSchool";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { school } = await getSchoolContext();
  const staticPages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/academics", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/admissions", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const }
  ];

  const entries: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: new URL(page.path, `${school.siteUrl}/`).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority
  }));

  for (const section of getAcademicMenuItems(school.id)) {
    entries.push({
      url: new URL(section.href, `${school.siteUrl}/`).toString(),
      changeFrequency: "monthly",
      priority: 0.8
    });
  }

  if (isBlogEnabledForSchool(school.id)) {
    entries.push({
      url: `${school.siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8
    });

    const posts = await getPublishedBlogPostsForSchool(school.id);
    for (const post of posts) {
      entries.push({
        url: `${school.siteUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt ?? post.publishedAt ?? post.createdAt,
        changeFrequency: "monthly",
        priority: 0.7
      });
    }
  }

  return entries;
}
