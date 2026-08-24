import { setRequestLocale } from "next-intl/server";
import { getPageData } from "@/lib/content/getPageData";
import { Hero } from "@/components/hero";
import { TrustStrip } from "@/components/trust-strip";
import { FeaturedProject } from "@/components/featured-project";
import { AudiencePaths } from "@/components/audience-paths";
import { Why } from "@/components/why";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";

type Params = Promise<{ locale: string }>;

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const data = await getPageData(locale as "id" | "en");
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <main>
        <Hero {...data.hero} />
        <TrustStrip {...data.trust} />
        <FeaturedProject {...data.featured} project={data.work.projects[0]} />
        <AudiencePaths {...data.audiences} />
        <Services {...data.services} />
        <Why {...data.why} />
        <Process {...data.process} />
        <Work {...data.work} />
        <Testimonials {...data.testimonials} />
        <Faq {...data.faq} />
        <Contact {...data.contact} />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
