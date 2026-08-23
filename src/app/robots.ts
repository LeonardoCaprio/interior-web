import type { MetadataRoute } from "next";
import { getPageData } from "@/lib/content/getPageData";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const data = await getPageData("id");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${data.siteUrl}/sitemap.xml`,
  };
}
