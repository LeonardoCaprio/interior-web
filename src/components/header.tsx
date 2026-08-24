"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import {
  IconChevronDown as CaretDown,
  IconMenu2 as List,
  IconX as X,
} from "@tabler/icons-react";
import type { Brand, NavLink } from "@/lib/content/types";

export function Header({
  brand,
  nav,
  ctaLabel,
}: {
  brand: Brand;
  nav: NavLink[];
  ctaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const sectionHref = (href: string) => (pathname === "/" ? href : `/${locale}${href}`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-lg font-bold tracking-tight">
            {brand.name}
          </span>
          <span className="hidden text-xs uppercase tracking-widest text-muted xl:block">
            {brand.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <a
              key={item.href}
              href={sectionHref(item.href)}
              className="text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className="flex h-11 items-center gap-1 rounded-full border border-line px-3 text-xs font-semibold uppercase tracking-wide transition-colors hover:border-ink"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={locale === "id" ? "Pilih bahasa" : "Choose language"}
            >
              {locale === "id" ? "ID" : "EN"}
              <CaretDown size={12} aria-hidden />
            </button>
            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 top-12 min-w-32 overflow-hidden rounded-lg border border-line bg-surface shadow-sm"
              >
                {[
                  { code: "id", label: "Indonesia" },
                  { code: "en", label: "English" },
                ].map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    role="option"
                    aria-selected={locale === l.code}
                    onClick={() => {
                      router.replace(pathname, { locale: l.code as "id" | "en" });
                      setLangOpen(false);
                    }}
                    className="block min-h-11 w-full px-4 py-2 text-left text-sm hover:bg-paper"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={sectionHref("#konsultasi")}
            className="hidden rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.98] sm:block"
          >
            {ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line lg:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} aria-hidden /> : <List size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-paper px-4 pb-6 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={sectionHref(item.href)}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-line py-3 text-base font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href={sectionHref("#konsultasi")}
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-accent px-4 py-3 text-center text-sm font-semibold text-white"
          >
            {ctaLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
