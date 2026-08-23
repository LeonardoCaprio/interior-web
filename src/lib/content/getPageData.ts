import { notFound } from "next/navigation";
import type { LandingPage, Locale } from "./types";

/**
 * Satu pintu konten.
 * Saat upgrade ke Payload CMS, cukup ganti isi fungsi ini.
 */
export async function getPageData(locale: Locale): Promise<LandingPage> {
  try {
    const mod = (await import(`@/content/${locale}/site`)) as { site: LandingPage };
    return mod.site;
  } catch {
    notFound();
  }
}
