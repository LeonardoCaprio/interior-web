import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  IconArrowLeft as ArrowLeft,
  IconArrowUpRight as ArrowUpRight,
} from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getPageData } from "@/lib/content/getPageData";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateStaticParams() {
  const data = await getPageData("id");
  return routing.locales.flatMap((locale) =>
    data.services.items.map((service) => ({ locale, slug: service.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = await getPageData(locale as "id" | "en");
  const service = data.services.items.find((item) => item.slug === slug);
  if (!service) return {};

  const title = service.title + " Pekanbaru | " + data.brand.name;
  const description =
    service.body +
    (locale === "id"
      ? " Konsultasikan kebutuhan proyek Anda di Pekanbaru."
      : " Discuss your project needs in Pekanbaru.");

  return {
    title,
    description,
    alternates: {
      canonical: "/" + locale + "/layanan/" + slug,
      languages: {
        id: "/id/layanan/" + slug,
        en: "/en/layanan/" + slug,
        "x-default": "/id/layanan/" + slug,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

export default async function ServicePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const data = await getPageData(locale as "id" | "en");
  const service = data.services.items.find((item) => item.slug === slug);
  if (!service) notFound();

  const isCommercial = slug === "kontraktor-interior-pekanbaru";
  const relatedProjects = data.work.projects
    .filter((project) => !isCommercial || project.categoryKey === "commercial")
    .slice(0, 2);
  const labels =
    locale === "id"
      ? {
          back: "Kembali ke layanan",
          included: "Yang termasuk",
          process: "Cara kami bekerja",
          projects: "Proyek terkait",
          cta: "Konsultasikan kebutuhan Anda",
          view: "Lihat proyek",
        }
      : {
          back: "Back to services",
          included: "What is included",
          process: "How we work",
          projects: "Related projects",
          cta: "Discuss your needs",
          view: "View project",
        };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.body,
    areaServed: "Pekanbaru, Riau",
    provider: { "@id": data.siteUrl + "/#business" },
    url: data.siteUrl + "/" + locale + "/layanan/" + slug,
  };

  return (
    <>
      <main>
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-24">
          <Link
            href="/#layanan"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-accent"
          >
            <ArrowLeft size={16} aria-hidden /> {labels.back}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {data.brand.location}
              </p>
              <h1 className="mt-4 font-display text-5xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                {service.title}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted">{service.body}</p>
              <a
                href={"/" + locale + "#konsultasi"}
                className="mt-7 inline-flex min-h-12 items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
              >
                {labels.cta}
              </a>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-surface">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {labels.included}
              </p>
              <ul className="mt-6 space-y-0">
                {service.points.map((point, index) => (
                  <li key={point} className="flex gap-5 border-t border-line py-5">
                    <span className="font-display text-sm font-bold text-accent">
                      0{index + 1}
                    </span>
                    <span className="font-display text-xl font-bold">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {labels.process}
              </p>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {data.process.steps.map((step) => (
                  <li
                    key={step.number}
                    className="rounded-xl border border-line bg-paper p-5"
                  >
                    <span className="font-display text-sm font-bold text-accent">
                      {step.number}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-bold">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <h2 className="font-display text-4xl font-bold tracking-[-0.035em]">
            {labels.projects}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                href={"/proyek/" + project.slug}
                className="group overflow-hidden rounded-xl border border-line bg-surface"
              >
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                />
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <p className="font-display text-xl font-bold">{project.title}</p>
                    <p className="mt-1 text-sm text-muted">{project.location}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    {labels.view} <ArrowUpRight size={16} aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
