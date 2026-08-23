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
    projects: [
      {
        title: "Rumah Asri",
        category: "Homes",
        categoryKey: "residential",
        location: "Panam Housing, Pekanbaru",
        year: "2025",
        image: {
          src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Family room with neutral sofa and wooden table",
        },
      },
      {
        title: "Titik Koma Cafe",
        category: "Business",
        categoryKey: "commercial",
        location: "Jl. Jenderal Sudirman, Pekanbaru",
        year: "2024",
        image: {
          src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Cafe interior with wooden chairs and pendant lights",
        },
      },
      {
        title: "Senja Apartment",
        category: "Homes",
        categoryKey: "residential",
        location: "Sudirman District, Pekanbaru",
        year: "2024",
        image: {
          src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Modern bedroom in neutral tones with soft textures",
        },
      },
      {
        title: "Sehat Mulia Clinic",
        category: "Business",
        categoryKey: "commercial",
        location: "Jl. Tuanku Tambusai, Pekanbaru",
        year: "2025",
        image: {
          src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 850,
          alt: "Modern workspace with tidy desks and chairs",
        },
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
