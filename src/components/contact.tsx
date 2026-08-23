"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import type { ContactField } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function Contact({
  label,
  title,
  highlight,
  body,
  fields,
  submitLabel,
  whatsapp,
  address,
  hours,
}: {
  label: string;
  title: string[];
  highlight: string;
  body: string;
  fields: ContactField[];
  submitLabel: string;
  whatsapp: string;
  address: string;
  hours: string;
}) {
  const locale = useLocale();
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState(false);

  const setField = (id: string, value: string) => {
    setValues((v) => ({ ...v, [id]: value }));
    if (error) setError(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fields.some((f) => !values[f.id]?.trim())) {
      setError(true);
      return;
    }

    const text = fields.map((f) => `${f.label}: ${values[f.id]}`).join("\n");
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <section id="konsultasi" className="bg-forest text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:gap-16 md:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
            {label}
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title.join(" ")} <span className="text-accent-soft">{highlight}</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-paper/70">{body}</p>

          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-paper/50">
                {locale === "id" ? "Alamat" : "Address"}
              </dt>
              <dd className="mt-1">{address}</dd>
            </div>
            <div>
              <dt className="font-semibold text-paper/50">
                {locale === "id" ? "Jam kerja" : "Hours"}
              </dt>
              <dd className="mt-1">{hours}</dd>
            </div>
            <div>
              <dt className="font-semibold text-paper/50">WhatsApp</dt>
              <dd className="mt-1">+{whatsapp}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="space-y-4">
            {fields.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-2 block text-sm font-medium text-paper/80"
                >
                  {field.label}
                </label>
                {field.id === "pesan" ? (
                  <textarea
                    id={field.id}
                    rows={4}
                    value={values[field.id] ?? ""}
                    onChange={(e) => setField(field.id, e.target.value)}
                    className="w-full rounded-lg border border-paper/25 bg-paper/5 px-4 py-3 text-paper placeholder:text-paper/40 focus:border-accent focus:outline-none"
                  />
                ) : (
                  <input
                    id={field.id}
                    type="text"
                    value={values[field.id] ?? ""}
                    onChange={(e) => setField(field.id, e.target.value)}
                    className="w-full rounded-lg border border-paper/25 bg-paper/5 px-4 py-3 text-paper placeholder:text-paper/40 focus:border-accent focus:outline-none"
                  />
                )}
              </div>
            ))}

            {error && (
              <p role="alert" className="text-sm font-medium text-accent-soft">
                {locale === "id"
                  ? "Mohon lengkapi semua kolom."
                  : "Please complete all fields."}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              {submitLabel}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
