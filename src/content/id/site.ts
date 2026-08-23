import type { LandingPage } from "@/lib/content/types";

export const site: LandingPage = {
  brand: {
    name: "Ruang Rapi",
    mark: "RR",
    tagline: "Interior & Kontraktor",
    location: "Pekanbaru, Riau",
  },
  nav: [
    { label: "Layanan", href: "#layanan" },
    { label: "Portofolio", href: "#portofolio" },
    { label: "Proses", href: "#proses" },
    { label: "Tanya Jawab", href: "#faq" },
  ],
  hero: {
    eyebrow: "Interior & Kontraktor, Pekanbaru",
    title: ["Presisi", "itu"],
    highlight: "terlihat.",
    intro:
      "Kami merancang dan membangun interior rumah dan usaha di Pekanbaru dengan hasil rapi, jadwal jelas, dan biaya transparan.",
    ctaLabel: "Konsultasi Gratis",
    secondaryLabel: "Lihat Portofolio",
    image: {
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      width: 1200,
      height: 900,
      alt: "Ruang tamu modern dengan pencahayaan hangat dan furnitur rapi",
    },
  },
  stats: [
    { value: "4", label: "Proyek selesai" },
    { value: "2", label: "Tipe: rumah & usaha" },
    { value: "Riau", label: "Area layanan" },
  ],
  why: {
    label: "Kenapa kami",
    title: ["Tiga alasan", "memilih"],
    highlight: "kami.",
    items: [
      {
        number: "01",
        title: "Hasil rapi",
        body: "Finishing dijaga detail sampai serah terima. Tidak ada sudut asal jadi.",
      },
      {
        number: "02",
        title: "Desain kekinian",
        body: "Layout dan material mengikuti tren, disesuaikan kebutuhan Anda, bukan template.",
      },
      {
        number: "03",
        title: "Biaya transparan",
        body: "RAB dirinci sebelum mulai. Tidak ada biaya yang muncul di tengah jalan.",
      },
    ],
  },
  services: {
    label: "Layanan",
    title: ["Yang kami", "kerjakan"],
    highlight: "untuk Anda.",
    items: [
      {
        title: "Desain Interior",
        body: "Konsep, layout, pemilihan material, dan visualisasi 3D sebelum eksekusi.",
        points: ["Konsep & moodboard", "Layout & visual 3D", "Material & furnitur"],
      },
      {
        title: "Renovasi",
        body: "Perombakan ruang lama jadi baru. Pembongkaran rapi, pembangunan ulang.",
        points: ["Rumah tinggal", "Kantor & toko", "Area basah: dapur, kamar mandi"],
      },
      {
        title: "Build & Kontraktor",
        body: "Pembangunan dari nol sampai serah terima. Satu tim, satu penanggung jawab.",
        points: ["RAB & jadwal", "Mandor & tukang tetap", "Garansi pengerjaan"],
      },
    ],
  },
  work: {
    label: "Portofolio",
    title: ["Dokumentasi", "yang sudah"],
    highlight: "dikerjakan.",
    filterAll: "Semua",
    filterResidential: "Rumah",
    filterCommercial: "Usaha",
    detailLabel: "Detail proyek",
    processLabel: "Proses pembangunan",
    projects: [
      {
        title: "Rumah Asri",
        category: "Rumah",
        categoryKey: "residential",
        location: "Perumahan Panam, Pekanbaru",
        year: "2025",
        duration: "3 bulan",
        scope: "Desain + renovasi penuh",
        about:
          "Rumah tinggal seluas 120 m2 ini dirombak dari layout lama yang gelap menjadi hunian terang. Fokusnya di ruang keluarga dan dapur: sekat dibuka, material kayu dipakai ulang, dan cahaya matahari diarahkan masuk sampai sore.",
        image: {
          src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Ruang keluarga dengan sofa netral dan meja kayu",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
            alt: "Pembongkaran dan pembangunan ulang dinding ruang keluarga",
          },
          {
            src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
            alt: "Pemasangan dinding dan plafon tahap tengah",
          },
          {
            src: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=900&q=80",
            alt: "Finishing furnitur dan pencahayaan sebelum serah terima",
          },
        ],
      },
      {
        title: "Kafe Titik Koma",
        category: "Usaha",
        categoryKey: "commercial",
        location: "Jl. Jenderal Sudirman, Pekanbaru",
        year: "2024",
        duration: "6 minggu",
        scope: "Build-out interior komersial",
        about:
          "Build-out kafe 80 m2 dengan target buka dalam dua bulan. Area bar dan dapur dirancang untuk alur kerja cepat, sementara area duduk dibuat hangat dengan kayu lokal dan pencahayaan redup yang nyaman.",
        image: {
          src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Interior kafe dengan kursi kayu dan lampu gantung",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
            alt: "Rangka partisi dan area bar sedang dikerjakan",
          },
          {
            src: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
            alt: "Pemasangan kabinet dan meja bar tahap tengah",
          },
          {
            src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=900&q=80",
            alt: "Kafe siap operasional dengan area duduk tertata",
          },
        ],
      },
      {
        title: "Apartemen Senja",
        category: "Rumah",
        categoryKey: "residential",
        location: "Kawasan Sudirman, Pekanbaru",
        year: "2024",
        duration: "5 minggu",
        scope: "Desain + renovasi ringan",
        about:
          "Unit apartemen 54 m2 dengan budget terbatas. Renovasi fokus ke kamar tidur dan area kerja: warna netral, storage built-in, dan pencahayaan lapis agar unit kecil terasa luas.",
        image: {
          src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Kamar tidur modern dengan warna netral dan tekstur halus",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&w=900&q=80",
            alt: "Pembongkaran dinding dan pembersihan area kerja",
          },
          {
            src: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=900&q=80",
            alt: "Pemasangan lemari built-in tahap tengah",
          },
          {
            src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
            alt: "Kamar tidur selesai dengan pencahayaan hangat",
          },
        ],
      },
      {
        title: "Klinik Sehat Mulia",
        category: "Usaha",
        categoryKey: "commercial",
        location: "Jl. Tuanku Tambusai, Pekanbaru",
        year: "2025",
        duration: "4 bulan",
        scope: "Build-out penuh",
        about:
          "Klinik dua lantai 220 m2. Ruang tunggu dan ruang praktik dirancang bersih dan tenang, dengan alur pasien yang jelas dari registrasi sampai ruang dokter. Material dipilih mudah dibersihkan dan tahan lama.",
        image: {
          src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Ruang kerja modern dengan meja dan kursi rapi",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
            alt: "Struktur lantai dua dan partisi sedang dikerjakan",
          },
          {
            src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
            alt: "Pemasangan plafon dan instalasi listrik tahap tengah",
          },
          {
            src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
            alt: "Ruang praktik selesai dengan meja dan pencahayaan terang",
          },
        ],
      },
    ],
  },
  process: {
    label: "Proses",
    title: ["Dari obrolan", "sampai"],
    highlight: "serah terima.",
    steps: [
      {
        number: "01",
        title: "Konsultasi",
        body: "Ceritakan kebutuhan dan budget. Kami dengar, kami catat, kami jawab jujur.",
      },
      {
        number: "02",
        title: "Desain & RAB",
        body: "Layout, visualisasi, dan rincian biaya. Semua jelas sebelum mulai.",
      },
      {
        number: "03",
        title: "Eksekusi",
        body: "Pembangunan oleh tim tetap. Progres dilaporkan rutin ke Anda.",
      },
      {
        number: "04",
        title: "Serah terima",
        body: "Pemeriksaan akhir bersama. Garansi pengerjaan menyusul setelahnya.",
      },
    ],
  },
  testimonials: {
    label: "Kata klien",
    title: ["Mereka yang", "sudah"],
    highlight: "percaya.",
    items: [
      {
        quote:
          "Pengerjaan rapi dan sesuai jadwal. Komunikasinya to the point, tidak bikin pusing.",
        name: "Andi Wijaya",
        role: "Pemilik rumah, Panam",
      },
      {
        quote:
          "RAB-nya transparan. Apa yang dibayar, itu yang dikerjakan. Tidak ada biaya dadakan.",
        name: "Rina Sari",
        role: "Owner Kafe Titik Koma",
      },
      {
        quote:
          "Hasil akhirnya melebihi ekspektasi. Detail finishing benar-benar dijaga.",
        name: "Hendra Gunawan",
        role: "Pemilik Klinik Sehat Mulia",
      },
    ],
  },
  faq: {
    label: "Tanya jawab",
    title: ["Yang sering", "ditanyakan"],
    highlight: "sebelum mulai.",
    items: [
      {
        q: "Berapa biaya desain interior?",
        a: "Tergantung luas dan lingkup pengerjaan. Setelah konsultasi, kami kirim RAB rinci. Tidak ada biaya tersembunyi.",
      },
      {
        q: "Berapa lama pengerjaan?",
        a: "Renovasi ringan sekitar 2-4 minggu, build penuh 2-4 bulan tergantung skala. Jadwal disepakati sebelum mulai.",
      },
      {
        q: "Area mana saja yang dilayani?",
        a: "Pekanbaru dan sekitarnya. Proyek besar di luar area bisa didiskusikan lebih dulu.",
      },
      {
        q: "Bisa hanya desain tanpa build?",
        a: "Bisa. Pilih desain interior saja, atau desain plus pengawasan saat build.",
      },
      {
        q: "Apakah ada garansi?",
        a: "Ada garansi pengerjaan. Rinciannya disepakati di kontrak sebelum proyek mulai.",
      },
      {
        q: "Bagaimana cara mulai?",
        a: "Klik Konsultasi Gratis, isi form singkat, dan kami balas lewat WhatsApp dengan langkah berikutnya.",
      },
    ],
  },
  contact: {
    label: "Kontak",
    title: ["Mulai dari", "obrolan"],
    highlight: "gratis.",
    body: "Ceritakan proyek Anda. Kami balas lewat WhatsApp dengan jawaban jujur dan langkah berikutnya.",
    fields: [
      { id: "nama", label: "Nama" },
      { id: "tipe", label: "Tipe proyek (rumah / usaha)" },
      { id: "luas", label: "Perkiraan luas (m2)" },
      { id: "pesan", label: "Ceritakan kebutuhan Anda" },
    ],
    submitLabel: "Kirim via WhatsApp",
    whatsapp: "6281234567890",
    address: "Pekanbaru, Riau",
    hours: "Senin - Sabtu, 08.00 - 17.00",
  },
  footer: {
    note: "Interior & kontraktor di Pekanbaru. Rapi, tepat waktu, transparan.",
    copyright: "© 2026 Ruang Rapi",
  },
  whatsapp: "6281234567890",
  siteUrl: "https://ruang-rapi.vercel.app",
  seo: {
    title: "Ruang Rapi - Interior & Kontraktor Pekanbaru",
    description:
      "Desain interior, renovasi, dan kontraktor di Pekanbaru. Hasil rapi, jadwal jelas, biaya transparan. Konsultasi gratis.",
  },
};
