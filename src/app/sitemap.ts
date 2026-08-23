import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPageData } from "@/lib/content/getPageData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await Promise.all(
    routing.locales.map(async (locale) => {
      const data = await getPageData(locale as "id" | "en");
      return {
        url: `${data.siteUrl}/${locale}`,
        lastModified: new Date(),
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${data.siteUrl}/${l}`]),
          ),
        },
      };
    }),
  );

  return entries;
}
