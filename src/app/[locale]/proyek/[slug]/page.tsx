import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  IconArrowLeft as ArrowLeft,
  IconArrowUpRight as ArrowUpRight,
  IconCalendar as CalendarBlank,
  IconClock as Clock,
  IconMapPin as MapPin,
  IconTool as Wrench,
} from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getPageData } from "@/lib/content/getPageData";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateStaticParams() {
  const data = await getPageData("id");
  return routing.locales.flatMap((locale) =>
    data.work.projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = await getPageData(locale as "id" | "en");
  const project = data.work.projects.find((item) => item.slug === slug);
  if (!project) return {};

  const title = project.title + " | " + data.brand.name;
  return {
    title,
    description: project.about,
    alternates: {
      canonical: "/" + locale + "/proyek/" + slug,
      languages: {
        id: "/id/proyek/" + slug,
        en: "/en/proyek/" + slug,
        "x-default": "/id/proyek/" + slug,
      },
    },
    openGraph: {
      title,
      description: project.about,
      type: "article",
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const data = await getPageData(locale as "id" | "en");
  const projectIndex = data.work.projects.findIndex((item) => item.slug === slug);
  if (projectIndex < 0) notFound();
  const project = data.work.projects[projectIndex];
  const nextProject =
    data.work.projects[(projectIndex + 1) % data.work.projects.length];
  const labels =
    locale === "id"
      ? {
          back: "Kembali ke portofolio",
          story: "Cerita proyek",
          process: "Proses pembangunan",
          next: "Proyek berikutnya",
          cta: "Punya kebutuhan serupa?",
          ctaBody:
            "Ceritakan kondisi ruang dan target Anda. Kami bantu menentukan langkah awalnya.",
          contact: "Konsultasikan proyek",
        }
      : {
          back: "Back to portfolio",
          story: "Project story",
          process: "Build process",
          next: "Next project",
          cta: "Planning something similar?",
          ctaBody:
            "Tell us about the space and your target. We will help define the first step.",
          contact: "Discuss your project",
        };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.about,
        image: [project.image.src, ...project.gallery.map((image) => image.src)],
        dateCreated: project.year,
        locationCreated: project.location,
        creator: { "@id": data.siteUrl + "/#business" },
        url: data.siteUrl + "/" + locale + "/proyek/" + project.slug,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: data.brand.name,
            item: data.siteUrl + "/" + locale,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: data.work.label,
            item: data.siteUrl + "/" + locale + "#portofolio",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: data.siteUrl + "/" + locale + "/proyek/" + project.slug,
          },
        ],
      },
    ],
  };

  return (
    <>
      <main>
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 md:pb-16 md:pt-20">
          <Link
            href="/#portofolio"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-accent"
          >
            <ArrowLeft size={16} aria-hidden /> {labels.back}
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {project.category} / {project.year}
              </p>
              <h1 className="mt-4 font-display text-5xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                {project.title}
              </h1>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-muted lg:col-span-4">
              <span className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 shrink-0" size={16} aria-hidden />{" "}
                {project.location}
              </span>
              <span className="inline-flex items-start gap-2">
                <Clock className="mt-0.5 shrink-0" size={16} aria-hidden />{" "}
                {project.duration}
              </span>
              <span className="inline-flex items-start gap-2">
                <CalendarBlank className="mt-0.5 shrink-0" size={16} aria-hidden />{" "}
                {project.year}
              </span>
              <span className="inline-flex items-start gap-2">
                <Wrench className="mt-0.5 shrink-0" size={16} aria-hidden />{" "}
                {project.scope}
              </span>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[96rem] px-4 sm:px-6">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            priority
            sizes="100vw"
            className="max-h-[46rem] w-full rounded-xl object-cover"
          />
        </div>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {labels.story}
            </p>
          </div>
          <p className="font-display text-2xl font-medium leading-relaxed tracking-[-0.02em] md:col-span-8 md:text-3xl">
            {project.about}
          </p>
        </section>

        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {labels.process}
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {project.gallery.map((image, index) => (
                <figure key={image.src}>
                  <div className="relative overflow-hidden rounded-xl bg-line">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={900}
                      height={680}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-72 w-full object-cover sm:h-80"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold">
                      0{index + 1}
                    </span>
                  </div>
                  <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                    {image.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {labels.cta}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em]">
              {labels.ctaBody}
            </h2>
            <a
              href={"/" + locale + "#konsultasi"}
              className="mt-7 inline-flex min-h-12 items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
            >
              {labels.contact}
            </a>
          </div>

          <Link
            href={"/proyek/" + nextProject.slug}
            className="group overflow-hidden rounded-xl border border-line bg-surface"
          >
            <Image
              src={nextProject.image.src}
              alt={nextProject.image.alt}
              width={nextProject.image.width}
              height={nextProject.image.height}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
            />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {labels.next}
                </p>
                <p className="mt-1 font-display text-xl font-bold">
                  {nextProject.title}
                </p>
              </div>
              <ArrowUpRight size={18} aria-hidden />
            </div>
          </Link>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
