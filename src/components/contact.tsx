"use client";

import { useState } from "react";
import {
  Button,
  FieldError,
  Input,
  Label,
  ListBox,
  Select,
  TextArea,
  TextField,
} from "@heroui/react";
import { IconCheck as Check } from "@tabler/icons-react";
import type { ContactField } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function Contact({
  label,
  title,
  highlight,
  body,
  fields,
  submitLabel,
  helperText,
  requiredError,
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
  helperText: string;
  requiredError: string;
  whatsapp: string;
  address: string;
  hours: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const setField = (id: string, value: string) => {
    setValues((current) => ({ ...current, [id]: value }));
  };

  const isInvalid = (field: ContactField) =>
    Boolean(submitted && field.required && !values[field.id]?.trim());

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitted(true);

    const missing = fields.find((field) => field.required && !values[field.id]?.trim());
    if (missing) {
      requestAnimationFrame(() => {
        const target =
          form.querySelector<HTMLElement>("#" + missing.id) ??
          form.querySelector<HTMLElement>("[data-field-id='" + missing.id + "']") ??
          form.querySelector<HTMLElement>("[name='" + missing.id + "']");
        target?.focus();
      });
      return;
    }

    const text = fields
      .filter((field) => values[field.id]?.trim())
      .map((field) => field.label + ": " + values[field.id])
      .join("\n");
    const url = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener");
  };

  const fieldClass = "space-y-2";
  const labelClass = "text-sm font-medium text-paper/80";
  const inputClass =
    "min-h-12 w-full rounded-lg border border-paper/25 bg-paper/5 px-4 py-3 text-paper placeholder:text-paper/40 data-[focused]:border-accent-warm";

  return (
    <section id="konsultasi" className="bg-forest text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:gap-16 md:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
            {label}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
            {title.join(" ")} <span className="text-accent-warm">{highlight}</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-paper/70">{body}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/55">
            {helperText}
          </p>

          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-paper/50">Alamat / Address</dt>
              <dd className="mt-1">{address}</dd>
            </div>
            <div>
              <dt className="font-semibold text-paper/50">Jam kerja / Hours</dt>
              <dd className="mt-1">{hours}</dd>
            </div>
            <div>
              <dt className="font-semibold text-paper/50">WhatsApp</dt>
              <dd className="mt-1">
                <a
                  className="underline decoration-paper/30 underline-offset-4"
                  href={"https://wa.me/" + whatsapp}
                >
                  +{whatsapp}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.06}>
          <form onSubmit={submit} noValidate className="space-y-5">
            {fields.map((field) => {
              const invalid = isInvalid(field);

              if (field.type === "choice") {
                return (
                  <Select
                    key={field.id}
                    name={field.id}
                    selectedKey={values[field.id] || null}
                    onSelectionChange={(key) =>
                      setField(field.id, key ? String(key) : "")
                    }
                    isRequired={field.required}
                    isInvalid={invalid}
                    fullWidth
                    className={fieldClass + " text-paper"}
                  >
                    <Label className={labelClass}>{field.label}</Label>
                    <Select.Trigger
                      data-field-id={field.id}
                      data-focus-ring="false"
                      className="flex min-h-12 w-full items-center justify-between rounded-lg border border-paper/25 bg-paper/5 px-4 py-3 text-left text-paper transition-colors data-[focus-visible]:border-accent-warm data-[open]:border-accent-warm"
                    >
                      <Select.Value className="text-paper data-[placeholder]:text-paper/45">
                        {({ defaultChildren, isPlaceholder }) =>
                          isPlaceholder ? field.placeholder : defaultChildren
                        }
                      </Select.Value>
                      <Select.Indicator className="h-5 w-5 shrink-0 text-paper/55 transition-transform data-[open]:rotate-180" />
                    </Select.Trigger>
                    <FieldError className="text-sm font-medium text-accent-warm">
                      {requiredError}
                    </FieldError>
                    <Select.Popover className="min-w-(--trigger-width) rounded-lg border border-line bg-surface p-1.5 text-ink shadow-xl">
                      <ListBox className="outline-none">
                        {field.options?.map((option) => (
                          <ListBox.Item
                            key={option.value}
                            id={option.value}
                            textValue={option.label}
                            className="flex min-h-11 cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold outline-none transition-colors data-[focused]:bg-accent/10 data-[selected]:bg-accent/10 data-[selected]:text-accent"
                          >
                            {option.label}
                            <ListBox.ItemIndicator className="text-accent">
                              {({ isSelected }) =>
                                isSelected ? (
                                  <Check size={17} stroke={2.25} aria-hidden />
                                ) : null
                              }
                            </ListBox.ItemIndicator>
                          </ListBox.Item>
                        ))}
                      </ListBox>
                    </Select.Popover>
                  </Select>
                );
              }

              return (
                <TextField
                  key={field.id}
                  id={field.id}
                  name={field.id}
                  value={values[field.id] ?? ""}
                  onChange={(value) => setField(field.id, value)}
                  isRequired={field.required}
                  isInvalid={invalid}
                  className={fieldClass}
                >
                  <Label className={labelClass}>{field.label}</Label>
                  {field.type === "textarea" ? (
                    <TextArea className={inputClass + " min-h-32 resize-y"} rows={4} />
                  ) : field.type === "number" ? (
                    <div className="relative">
                      <Input
                        data-focus-ring="false"
                        className={
                          inputClass +
                          " appearance-none pr-16 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                        }
                        type="number"
                        min={0}
                        inputMode="numeric"
                      />
                      <span className="pointer-events-none absolute inset-y-px right-px flex min-w-14 items-center justify-center rounded-r-[0.45rem] border-l border-paper/20 bg-forest px-3 text-sm font-semibold text-paper/65">
                        {field.suffix}
                      </span>
                    </div>
                  ) : (
                    <Input className={inputClass} type="text" autoComplete="name" />
                  )}
                  <FieldError className="text-sm font-medium text-accent-warm">
                    {requiredError}
                  </FieldError>
                </TextField>
              );
            })}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              data-track="contact-submit"
              className="min-h-13 rounded-full font-semibold"
            >
              {submitLabel}
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
