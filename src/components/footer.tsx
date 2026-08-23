import type { Brand } from "@/lib/content/types";

export function Footer({
  brand,
  note,
  copyright,
}: {
  brand: Brand;
  note: string;
  copyright: string;
}) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-lg font-extrabold tracking-tight">
            {brand.name}
          </p>
          <p className="mt-1 max-w-xs text-sm text-muted">{note}</p>
        </div>
        <div className="text-sm text-muted">
          <p className="font-medium text-ink">{brand.location}</p>
          <p className="mt-1">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
