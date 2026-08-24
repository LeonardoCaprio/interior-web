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
        "x-default": "/id",
      },
    },
    openGraph: {
      title: data.seo.title,
      description: data.seo.description,
      type: "website",
      url: `/${locale}`,
      siteName: data.brand.name,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.seo.title,
      description: data.seo.description,
      images: ["/opengraph-image"],
    },
    icons: { icon: "/icon.svg" },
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
    "@id": `${data.siteUrl}/#business`,
    name: data.brand.name,
    description: data.seo.description,
    image: `${data.siteUrl}/opengraph-image`,
    areaServed: "Pekanbaru, Riau",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pekanbaru",
      addressRegion: "Riau",
      addressCountry: "ID",
    },
    url: data.siteUrl,
    telephone: `+${data.whatsapp}`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${data.whatsapp}`,
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["id", "en"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "id" ? "Layanan interior" : "Interior services",
      itemListElement: data.services.items.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.body,
        },
      })),
    },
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
              services={data.services.items}
              projects={data.work.projects}
              whatsapp={data.whatsapp}
              locale={locale}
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
