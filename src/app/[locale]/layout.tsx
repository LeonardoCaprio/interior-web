import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Archivo, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { routing } from "@/i18n/routing";
import { getPageData } from "@/lib/content/getPageData";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type Params = Promise<{ locale: string }>;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const data = await getPageData(locale as "id" | "en");

  return {
    metadataBase: new URL(data.siteUrl),
    title: data.seo.title,
    description: data.seo.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        id: "/id",
        en: "/en",
      },
    },
    openGraph: {
      title: data.seo.title,
      description: data.seo.description,
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const data = await getPageData(locale as "id" | "en");
  const messages = await getMessages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: data.brand.name,
    description: data.seo.description,
    areaServed: "Pekanbaru, Riau",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pekanbaru",
      addressRegion: "Riau",
      addressCountry: "ID",
    },
    url: data.siteUrl,
    telephone: `+${data.whatsapp}`,
  };

  return (
    <html lang={locale} className={`${archivo.variable} ${jakarta.variable}`}>
      <body>
        <MotionConfig reducedMotion="user">
          <NextIntlClientProvider messages={messages}>
            <ScrollProgress />
            <Header brand={data.brand} nav={data.nav} ctaLabel={data.hero.ctaLabel} />
            {children}
            <Footer
              brand={data.brand}
              note={data.footer.note}
              copyright={data.footer.copyright}
            />
          </NextIntlClientProvider>
        </MotionConfig>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
