import type { MetadataRoute } from "next";

import { getSchoolContext } from "@/lib/getSchool";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { school } = await getSchoolContext();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/admin/"]
    },
    sitemap: `${school.siteUrl}/sitemap.xml`,
    host: school.siteUrl
  };
}
