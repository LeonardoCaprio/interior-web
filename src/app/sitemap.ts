import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPageData } from "@/lib/content/getPageData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getPageData("id");
  const paths = [
    "",
    ...data.services.items.map((service) => `/layanan/${service.slug}`),
    ...data.work.projects.map((project) => `/proyek/${project.slug}`),
  ];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${data.siteUrl}/${locale}${path}`,
      changeFrequency: path ? ("monthly" as const) : ("weekly" as const),
      priority: path ? 0.8 : 1,
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((language) => [
              language,
              `${data.siteUrl}/${language}${path}`,
            ]),
          ),
          "x-default": `${data.siteUrl}/id${path}`,
        },
      },
    })),
  );
}
