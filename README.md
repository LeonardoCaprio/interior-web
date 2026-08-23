# Ruang Rapi - Landing Page Interior & Kontraktor Pekanbaru

Landing page bilingual (ID/EN) untuk usaha interior & kontraktor. Dibangun dengan
Next.js App Router + TypeScript + Tailwind CSS 4 + next-intl + framer-motion.

## Menjalankan

```bash
npm install --include=dev   # bila node_modules belum lengkap (config omit=dev di npm)
npm run dev                 # http://localhost:3000 (redirect ke /id)
npm run check               # prettier + oxlint + tsc
npm run build               # produksi (SSG per locale)
```

## Mengedit konten

Semua teks halaman ada di **satu tempat**:

- `src/content/id/site.ts` - konten bahasa Indonesia
- `src/content/en/site.ts` - konten bahasa Inggris
- `messages/id.json` / `messages/en.json` - label UI (nav, form)

Ubah teks di file itu, tampilan berubah tanpa menyentuh komponen. Tipe data
(schema konten) ada di `src/lib/content/types.ts`.

### Yang WAJIB diganti klien sebelum go-live

| Item | Lokasi |
| --- | --- |
| Nomor WhatsApp asli | `whatsapp` di `site.ts` kedua locale + `contact.whatsapp` |
| Nama usaha final | `brand.name` (placeholder: "Ruang Rapi") |
| Foto 4 proyek asli | `work.projects[].image` (URL atau letakkan di `public/` dan pakai path lokal) |
| Testimoni asli | `testimonials.items` (yang sekarang placeholder) |
| Logo (kalau ada) | tambah di `brand` dan tampilkan di `components/header.tsx` |
| Alamat & jam kerja asli | `contact.address` / `contact.hours` |
| Domain final | `siteUrl` (untuk SEO, sitemap, canonical) |

### Menambah foto proyek

Letakkan file di `public/` (mis. `public/proyek1.jpg`), lalu di `site.ts`:

```ts
image: { src: "/proyek1.jpg", width: 1200, height: 850, alt: "Deskripsi foto" }
```

## Struktur

- `src/app/[locale]/` - layout (font, metadata, JSON-LD GeneralContractor) + halaman
- `src/components/` - section per komponen (hero, stats, why, services, work,
  process, testimonials, faq, contact, header, footer)
- `src/lib/content/` - content layer (`getPageData(locale)`), siap diganti CMS nanti
- `src/i18n/` - routing locale (default `id`)

## Checklist handover

- [ ] Nomor WA + alamat + jam kerja asli
- [ ] Nama usaha final + logo
- [ ] Foto 4 proyek asli (label lokasi & tahun)
- [ ] Testimoni asli 2-3 klien
- [ ] Domain (`.com`/`.id`) di akun klien, registrar Cloudflare
