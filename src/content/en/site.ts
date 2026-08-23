import type { LandingPage } from "@/lib/content/types";

export const site: LandingPage = {
  brand: {
    name: "Ruang Rapi",
    mark: "RR",
    tagline: "Interior & Contractor",
    location: "Pekanbaru, Riau",
  },
  nav: [
    { label: "Services", href: "#layanan" },
    { label: "Portfolio", href: "#portofolio" },
    { label: "Process", href: "#proses" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "Interior & Contractor, Pekanbaru",
    title: ["Precision", "you can"],
    highlight: "see.",
    intro:
      "We design and build interiors for homes and businesses in Pekanbaru with clean results, clear timelines, and transparent pricing.",
    ctaLabel: "Free Consultation",
    secondaryLabel: "See Our Work",
    image: {
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      width: 1200,
      height: 900,
      alt: "Modern living room with warm lighting and neat furniture",
    },
  },
  stats: [
    { value: "4", label: "Projects completed" },
    { value: "2", label: "Types: home & business" },
    { value: "Riau", label: "Service area" },
  ],
  why: {
    label: "Why us",
    title: ["Three reasons", "to choose"],
    highlight: "us.",
    items: [
      {
        number: "01",
        title: "Clean results",
        body: "Finishing is held to detail until handover. No rough corners.",
      },
      {
        number: "02",
        title: "Current design",
        body: "Layout and materials follow trends, fitted to your needs, not a template.",
      },
      {
        number: "03",
        title: "Transparent pricing",
        body: "The budget breakdown is itemized before we start. No surprise costs.",
      },
    ],
  },
  services: {
    label: "Services",
    title: ["What we"],
    highlight: "do for you.",
    items: [
      {
        title: "Interior Design",
        body: "Concept, layout, material selection, and 3D visualization before execution.",
        points: ["Concept & moodboard", "Layout & 3D views", "Materials & furniture"],
      },
      {
        title: "Renovation",
        body: "Rework old spaces into new. Clean demolition, careful rebuild.",
        points: ["Residential", "Offices & shops", "Wet areas: kitchen, bath"],
      },
      {
        title: "Build & Contracting",
        body: "From ground up to handover. One team, one point of responsibility.",
        points: ["Budget & schedule", "In-house crew", "Workmanship warranty"],
      },
    ],
  },
  work: {
    label: "Portfolio",
    title: ["Documentation of", "what we"],
    highlight: "built.",
    filterAll: "All",
    filterResidential: "Homes",
    filterCommercial: "Business",
    detailLabel: "Project details",
    processLabel: "Build process",
    projects: [
      {
        title: "Rumah Asri",
        category: "Homes",
        categoryKey: "residential",
        location: "Panam Housing, Pekanbaru",
        year: "2025",
        duration: "3 months",
        scope: "Design + full renovation",
        about:
          "A 120 m2 family home reworked from a dark layout into a bright living space. Focus on the family room and kitchen: walls opened up, wood materials reused, and daylight guided in until late afternoon.",
        image: {
          src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Family room with neutral sofa and wooden table",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
            alt: "Demolition and rebuilding of the family room walls",
          },
          {
            src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
            alt: "Mid-stage wall and ceiling installation",
          },
          {
            src: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=900&q=80",
            alt: "Furniture and lighting finishing before handover",
          },
        ],
      },
      {
        title: "Titik Koma Cafe",
        category: "Business",
        categoryKey: "commercial",
        location: "Jl. Jenderal Sudirman, Pekanbaru",
        year: "2024",
        duration: "6 weeks",
        scope: "Commercial interior build-out",
        about:
          "An 80 m2 cafe build-out with a two-month opening target. The bar and kitchen are designed for fast workflow, while the seating area feels warm with local wood and soft lighting.",
        image: {
          src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Cafe interior with wooden chairs and pendant lights",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
            alt: "Partition framing and bar area under construction",
          },
          {
            src: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
            alt: "Mid-stage cabinet and bar counter installation",
          },
          {
            src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=900&q=80",
            alt: "Cafe ready to operate with seating arranged",
          },
        ],
      },
      {
        title: "Senja Apartment",
        category: "Homes",
        categoryKey: "residential",
        location: "Sudirman District, Pekanbaru",
        year: "2024",
        duration: "5 weeks",
        scope: "Design + light renovation",
        about:
          "A 54 m2 apartment unit on a tight budget. Renovation focused on the bedroom and workspace: neutral colors, built-in storage, and layered lighting to make the small unit feel larger.",
        image: {
          src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Modern bedroom in neutral tones with soft textures",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&w=900&q=80",
            alt: "Wall demolition and workspace cleanup",
          },
          {
            src: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=900&q=80",
            alt: "Mid-stage built-in wardrobe installation",
          },
          {
            src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
            alt: "Finished bedroom with warm lighting",
          },
        ],
      },
      {
        title: "Sehat Mulia Clinic",
        category: "Business",
        categoryKey: "commercial",
        location: "Jl. Tuanku Tambusai, Pekanbaru",
        year: "2025",
        duration: "4 months",
        scope: "Full build-out",
        about:
          "A 220 m2 two-story clinic. The waiting and practice rooms are designed clean and calm, with a clear patient flow from registration to the doctor's room. Materials chosen for easy cleaning and durability.",
        image: {
          src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Modern workspace with tidy desks and chairs",
        },
        gallery: [
          {
            src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
            alt: "Second floor structure and partitions under construction",
          },
          {
            src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
            alt: "Mid-stage ceiling and electrical installation",
          },
          {
            src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
            alt: "Finished practice room with desk and bright lighting",
          },
        ],
      },
    ],
  },
  process: {
    label: "Process",
    title: ["From talk", "to"],
    highlight: "handover.",
    steps: [
      {
        number: "01",
        title: "Consultation",
        body: "Tell us your needs and budget. We listen, take notes, and answer honestly.",
      },
      {
        number: "02",
        title: "Design & budget",
        body: "Layout, visualization, and itemized costs. Everything clear before we start.",
      },
      {
        number: "03",
        title: "Execution",
        body: "Built by our in-house crew. Progress reported to you regularly.",
      },
      {
        number: "04",
        title: "Handover",
        body: "Final walkthrough together. Workmanship warranty follows after.",
      },
    ],
  },
  testimonials: {
    label: "Client words",
    title: ["Those who", "already"],
    highlight: "trust us.",
    items: [
      {
        quote:
          "Clean work and on schedule. Communication is to the point, no headaches.",
        name: "Andi Wijaya",
        role: "Homeowner, Panam",
      },
      {
        quote: "The budget breakdown is transparent. What you pay is what gets built.",
        name: "Rina Sari",
        role: "Owner, Titik Koma Cafe",
      },
      {
        quote:
          "The final result exceeded expectations. Finishing details are truly maintained.",
        name: "Hendra Gunawan",
        role: "Owner, Sehat Mulia Clinic",
      },
    ],
  },
  faq: {
    label: "FAQ",
    title: ["Common questions", "before"],
    highlight: "starting.",
    items: [
      {
        q: "How much does interior design cost?",
        a: "It depends on size and scope. After the consultation we send an itemized budget. No hidden fees.",
      },
      {
        q: "How long does the work take?",
        a: "Light renovation around 2-4 weeks, full builds 2-4 months depending on scale. The schedule is agreed before we start.",
      },
      {
        q: "Which areas do you serve?",
        a: "Pekanbaru and surrounding areas. Larger projects outside the area can be discussed first.",
      },
      {
        q: "Can we get design only, without build?",
        a: "Yes. Choose interior design only, or design plus supervision during the build.",
      },
      {
        q: "Is there a warranty?",
        a: "Yes, there is a workmanship warranty. Details are agreed in the contract before the project starts.",
      },
      {
        q: "How do we start?",
        a: "Click Free Consultation, fill the short form, and we reply on WhatsApp with the next steps.",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: ["Start with a", "free"],
    highlight: "conversation.",
    body: "Tell us about your project. We reply on WhatsApp with honest answers and the next step.",
    fields: [
      { id: "nama", label: "Name" },
      { id: "tipe", label: "Project type (home / business)" },
      { id: "luas", label: "Estimated area (m2)" },
      { id: "pesan", label: "Tell us what you need" },
    ],
    submitLabel: "Send via WhatsApp",
    whatsapp: "6281234567890",
    address: "Pekanbaru, Riau",
    hours: "Mon - Sat, 08.00 - 17.00",
  },
  footer: {
    note: "Interior & contractor in Pekanbaru. Clean, on time, transparent.",
    copyright: "© 2026 Ruang Rapi",
  },
  whatsapp: "6281234567890",
  siteUrl: "https://ruang-rapi.vercel.app",
  seo: {
    title: "Ruang Rapi - Interior & Contractor Pekanbaru",
    description:
      "Interior design, renovation, and contracting in Pekanbaru. Clean results, clear timelines, transparent pricing. Free consultation.",
  },
};
