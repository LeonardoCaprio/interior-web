export type Locale = "id" | "en";

export interface Brand {
  name: string;
  mark: string;
  tagline: string;
  location: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ImageData {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Hero {
  eyebrow: string;
  title: string[];
  highlight: string;
  intro: string;
  ctaLabel: string;
  secondaryLabel: string;
  image: ImageData;
}

export interface Stat {
  value: string;
  label: string;
}

export interface WhyItem {
  number: string;
  title: string;
  body: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  body: string;
  points: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  categoryKey: "residential" | "commercial";
  location: string;
  year: string;
  duration: string;
  scope: string;
  about: string;
  image: ImageData;
  gallery: ProjectImage[];
}

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ContactField {
  id: string;
  label: string;
  type: "text" | "choice" | "number" | "textarea";
  required?: boolean;
  placeholder?: string;
  suffix?: string;
  options?: { value: string; label: string }[];
}

export interface TrustItem {
  title: string;
  body: string;
}

export interface AudienceItem {
  title: string;
  body: string;
  points: string[];
  href: string;
}

export interface LandingPage {
  brand: Brand;
  nav: NavLink[];
  hero: Hero;
  stats: Stat[];
  trust: { label: string; items: TrustItem[] };
  featured: {
    label: string;
    title: string[];
    highlight: string;
    processLabel: string;
    resultLabel: string;
    detailLabel: string;
  };
  audiences: {
    label: string;
    title: string[];
    highlight: string;
    items: AudienceItem[];
  };
  why: { label: string; title: string[]; highlight: string; items: WhyItem[] };
  services: { label: string; title: string[]; highlight: string; items: ServiceItem[] };
  work: {
    label: string;
    title: string[];
    highlight: string;
    filterAll: string;
    filterResidential: string;
    filterCommercial: string;
    detailLabel: string;
    processLabel: string;
    projects: Project[];
  };
  process: { label: string; title: string[]; highlight: string; steps: ProcessStep[] };
  testimonials: {
    label: string;
    title: string[];
    highlight: string;
    items: Testimonial[];
  };
  faq: { label: string; title: string[]; highlight: string; items: FaqItem[] };
  contact: {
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
  };
  footer: { note: string; copyright: string };
  whatsapp: string;
  siteUrl: string;
  seo: { title: string; description: string };
}
