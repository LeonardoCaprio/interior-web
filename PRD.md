# PRD — Landing Page Ruang Rapi (Interior & Kontraktor, Pekanbaru)

> Nama "Ruang Rapi" adalah placeholder sampai klien memutuskan nama final.
> Semua konten di bawah bisa diganti via `src/content/{id,en}/site.ts`.

## Problem Statement

Pemilik rumah dan usaha di Pekanbaru sering kecewa pada kontraktor: hasil tidak
rapi, jadwal molor, biaya membengkak di tengah jalan, dan komunikasi bertele-tele.
Mereka butuh satu pihak yang bisa dipercaya dari desain sampai serah terima.

## Target User

- Pemilik rumah/apartemen yang mau renovasi atau desain interior hunian.
- Pemilik usaha (kafe, kantor, klinik, toko) yang butuh build-out interior.
- Perangkat utama: ponsel (WhatsApp-driven), lalu desktop.
- Karakter pasar: menghargai keterusterangan, ingin kepastian biaya & jadwal.

## Value Proposition

**"Presisi itu terlihat."** Satu kalimat: kami merancang dan membangun interior
dengan hasil rapi, jadwal jelas, dan biaya transparan.

3 poin pendukung:

1. **Rapi, bukan asal jadi** - detail finishing dijaga sampai serah terima.
2. **Desain kekinian** - layout & material mengikuti tren, bukan template.
3. **Biaya & jadwal jelas** - RAB dirinci sebelum mulai, tanpa biaya siluman.

## CTA

- **Utama**: "Konsultasi Gratis" -> WhatsApp pre-filled (`https://wa.me/<nomor>?text=...`).
- **Sekunder**: "Lihat Portofolio" -> scroll ke section portfolio.
- Satu label per intent di seluruh halaman (nav, hero, CTA akhir, footer).

## Sections (urutan + layout family berbeda per section)

| #   | Section   | Isi ringkas (ID)                                               | Layout family                            |
| --- | --------- | -------------------------------------------------------------- | ---------------------------------------- |
| 1   | Hero      | Headline "Presisi itu terlihat." + sub + 2 CTA + foto interior | Asymmetric split (teks kiri, foto kanan) |
| 2   | Stats     | 4 proyek selesai / 2 kategori / Riau & sekitarnya              | Baris angka + measure line               |
| 3   | Why us    | 3 pilar bernomor (01-03)                                       | Numbered rows + measure line             |
| 4   | Services  | Desain Interior, Renovasi, Build & Kontraktor                  | Grid 1 foto + 3 item                     |
| 5   | Portfolio | 4 proyek, filter Residensial/Komersial                         | Gallery grid + filter (client)           |
| 6   | Process   | Konsultasi -> Desain & RAB -> Eksekusi -> Serah terima         | 4 langkah horizontal + garis penghubung  |
| 7   | Testimoni | 3 kutipan (PLACEHOLDER - wajib diganti asli)                   | Quote besar + 2 kecil asimetris          |
| 8   | FAQ       | 6 tanya jawab (biaya, durasi, area, garansi)                   | 2 kolom: judul kiri, accordion kanan     |
| 9   | CTA akhir | "Mulai dari obrolan gratis." + form singkat -> WA              | Blok gelap forest                        |

## Copy Direction

- Nada: tegas, hangat, to-the-point. Bahasa Indonesia kasual-bisnis, tanpa jargon.
- EN: padanan langsung dengan nada sama.
- Tidak ada em-dash, tidak ada angka palsu, tidak ada jargon ("seamless", "elevate").
- Angka yang dipakai hanya fakta dari brief: 4 proyek, 2 kategori, area Riau.

## Design System (keputusan)

- **Design read**: landing bisnis lokal untuk pemilik rumah & usaha, bahasa visual
  "solid & modern", bukan editorial-klasik.
- **Dials**: VARIANCE 7 / MOTION 6 / DENSITY 4.
- **Palet** (bukan krem+brass, itu AI-default terlarang):
  - `paper` #EDEFE9 (sage-white, dingin)
  - `ink` #171D18 (near-black hijau)
  - `forest` #1F3A2C (deep forest green - permukaan gelap)
  - `moss` #55705C (hijau tengah)
  - `accent` #C7772E (burnt amber - SATU aksen, dipakai konsisten di semua CTA)
  - `line` #CDD2C8, `muted` #5B645C
- **Font** (next/font self-hosted): display **Syne** (700/800), body **Outfit** (400/500/600). Tanpa serif.
- **Radius**: satu skala - sharp untuk kartu foto (rounded-xl), pill untuk tombol.
- **Signature element**: **Measure line** - garis horizontal bergaris ukur (seperti meteran tukang) di header section & proses. Merekam nilai inti klien: presisi. Nomor urut hanya di tempat yang memang berurutan (pilar why-us, langkah proses, indeks portfolio).
- **Motion** (semua hormati prefers-reduced-motion): reveal stagger di hero (load), whileInView di tiap section, hover zoom pada kartu portfolio, garis proses "menggambar" saat masuk viewport. Tanpa marquee, tanpa scroll-hijack.
- **Tema**: light, dengan SATU blok gelap forest di CTA akhir (color block yang disengaja).
- **Ikon**: @phosphor-icons/react (strokeWidth 1.5).

## Decisions

- Bahasa: bilingual ID (default) + EN, routing next-intl `[locale]`.
- Gambar: stock Unsplash dulu (interior relevan), foto asli klien menggantikan nanti.
- Framework: Next.js App Router + TS + Tailwind v4 + framer-motion + next-intl.
- JSON-LD: GeneralContractor/LocalBusiness (alamat Pekanbaru).
- Form: nama, tipe proyek, luas, pesan -> buka WA pre-filled. Validasi inline.

## Konten yang masih perlu dikumpulkan dari klien (checklist)

- [ ] Nama usaha final (pengganti "Ruang Rapi")
- [ ] Logo / warna brand (kalau ada)
- [ ] Nomor WhatsApp asli
- [ ] Alamat lengkap + jam kerja
- [ ] 4 foto proyek asli (residensial & komersial) + nama & lokasi tiap proyek
- [ ] Testimoni asli 2-3 klien (WAJIB - yang di halaman ini placeholder)
- [ ] Link Instagram (kalau ada)
- [ ] Domain yang diinginkan (`.com` / `.id`)
