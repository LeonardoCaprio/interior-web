import { setRequestLocale } from "next-intl/server";
import { getPageData } from "@/lib/content/getPageData";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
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

  return (
    <main>
      <Hero {...data.hero} />
      <Stats items={data.stats} />
      <Why {...data.why} />
      <Services {...data.services} />
      <Work {...data.work} />
      <Process {...data.process} />
      <Testimonials {...data.testimonials} />
      <Faq {...data.faq} />
      <Contact {...data.contact} />
    </main>
  );
}
