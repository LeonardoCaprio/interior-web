import Image from "next/image";
import {
  IconArrowUpRight as ArrowUpRight,
  IconCalendar as CalendarBlank,
  IconClock as Clock,
  IconMapPin as MapPin,
} from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function FeaturedProject({
  label,
  title,
  highlight,
  processLabel,
  resultLabel,
  detailLabel,
  project,
}: {
  label: string;
  title: string[];
  highlight: string;
  processLabel: string;
  resultLabel: string;
  detailLabel: string;
  project: Project;
}) {
  const processImage = project.gallery[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {label}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            {title.join(" ")} <span className="text-accent">{highlight}</span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">
          {project.about}
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {processImage && (
          <Reveal className="relative overflow-hidden rounded-xl bg-line">
            <Image
              src={processImage.src}
              alt={processImage.alt}
              width={900}
              height={680}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-80 w-full object-cover sm:h-[30rem]"
            />
            <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur">
              {processLabel}
            </span>
          </Reveal>
        )}
        <Reveal delay={0.06} className="relative overflow-hidden rounded-xl bg-line">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-80 w-full object-cover sm:h-[30rem]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
            {resultLabel}
          </span>
        </Reveal>
      </div>

      <Reveal className="mt-5 flex flex-col gap-5 border-b border-line pb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight">
            {project.title}
          </h3>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={16} aria-hidden /> {project.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarBlank size={16} aria-hidden /> {project.year}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={16} aria-hidden /> {project.duration}
            </span>
          </div>
        </div>
        <Link
          href={`/proyek/${project.slug}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
        >
          {detailLabel} <ArrowUpRight size={16} aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
