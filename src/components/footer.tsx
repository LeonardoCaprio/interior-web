import { Link } from "@/i18n/navigation";
import type { Brand, Project, ServiceItem } from "@/lib/content/types";

export function Footer({
  brand,
  note,
  copyright,
  services,
  projects,
  whatsapp,
  locale,
}: {
  brand: Brand;
  note: string;
  copyright: string;
  services: ServiceItem[];
  projects: Project[];
  whatsapp: string;
  locale: string;
}) {
  const labels =
    locale === "id"
      ? { services: "Layanan", projects: "Proyek", contact: "Hubungi via WhatsApp" }
      : {
          services: "Services",
          projects: "Projects",
          contact: "Contact us on WhatsApp",
        };

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-xl font-bold tracking-tight">{brand.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{note}</p>
          <a
            href={"https://wa.me/" + whatsapp}
            className="mt-6 inline-flex min-h-11 items-center rounded-full border border-ink px-4 py-2 text-sm font-semibold hover:bg-ink hover:text-paper"
          >
            {labels.contact}
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {labels.services}
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="hover:text-accent" href={"/layanan/" + service.slug}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {labels.projects}
          </p>
          <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2 md:grid-cols-1">
            {projects.slice(0, 4).map((project) => (
              <li key={project.slug}>
                <Link className="hover:text-accent" href={"/proyek/" + project.slug}>
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-medium text-ink">{brand.location}</p>
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
