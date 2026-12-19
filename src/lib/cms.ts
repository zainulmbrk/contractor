import { getPayload } from "payload";
import config from "@payload-config";
import type { PortfolioProjectDetail, Testimonial, ServiceItem, FaqItem } from "@/lib/data/types";

// Sementara, sampai payload-types.ts bisa di-generate (supaya TypeScript tidak protes)
const PROJECTS = "projects" as never;

const categoryLabels: Record<string, string> = {
  "rumah-tinggal": "Rumah Tinggal",
  renovasi: "Renovasi",
  interior: "Interior Custom",
  komersial: "Komersial",
};

export type MediaDoc = { url?: string | null } | string | null | undefined;

type ProjectDoc = {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  duration?: string | null;
  landArea?: string | null;
  buildingArea?: string | null;
  image: MediaDoc;
  gallery?: { image: MediaDoc }[] | null;
  description: string;
  challenge?: string | null;
  solution?: string | null;
  features?: { text: string }[] | null;
};

export function mediaUrl(m: MediaDoc): string {
  if (m && typeof m === "object" && m.url) return m.url.split("?")[0];
  return "";
}

function toProject(d: ProjectDoc): PortfolioProjectDetail {
  return {
    id: d.id,
    slug: d.slug,
    title: d.title,
    category: d.category,
    categoryLabel: categoryLabels[d.category] ?? d.category,
    location: d.location,
    year: d.year,
    imageUrl: mediaUrl(d.image),
    description: d.description,
    duration: d.duration ?? "-",
    landArea: d.landArea ?? "-",
    buildingArea: d.buildingArea ?? "-",
    challenge: d.challenge ?? "",
    solution: d.solution ?? "",
    gallery: (d.gallery ?? []).map((g) => mediaUrl(g.image)).filter(Boolean),
    features: (d.features ?? []).map((f) => f.text),
  };
}

export async function getProjects(): Promise<PortfolioProjectDetail[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: PROJECTS,
    depth: 2,
    limit: 100,
    sort: "createdAt",
  });
  return (docs as unknown as ProjectDoc[]).map(toProject);
}

export async function getProjectBySlug(slug: string) {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: PROJECTS,
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
  });
  return docs[0] ? toProject(docs[0] as unknown as ProjectDoc) : undefined;
}

export type SiteSettings = {
  companyName: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  addressDetail: string;
  hours: { label: string; value: string }[];
  socials: { instagram: string; facebook: string; youtube: string; linkedin: string };
};

const defaultSettings: SiteSettings = {
  companyName: "Karya Abadi Bangunan",
  whatsapp: "6281234567890",
  phone: "+62 812-3456-7890",
  email: "karyaabadibangunan@gmail.com",
  address: "Jl. Boulevard Barat No. 88, BSD City",
  addressDetail: "Tangerang Selatan, Banten 15331",
  hours: [
    { label: "Senin - Sabtu", value: "08.00 - 17.00 WIB" },
    { label: "Minggu", value: "Libur (Respon WA Tetap Buka)" },
  ],
  socials: { instagram: "", facebook: "", youtube: "", linkedin: "" },
};

export async function getSiteSettings(): Promise<SiteSettings> {
  const payload = await getPayload({ config });
  const raw = (await payload.findGlobal({
    slug: "site-settings" as never,
  })) as unknown as Partial<SiteSettings> | null;

  const hours = (raw?.hours ?? []).map((h) => ({ label: h.label, value: h.value }));

  return {
    companyName: raw?.companyName || defaultSettings.companyName,
    whatsapp: raw?.whatsapp || defaultSettings.whatsapp,
    phone: raw?.phone || defaultSettings.phone,
    email: raw?.email || defaultSettings.email,
    address: raw?.address || defaultSettings.address,
    addressDetail: raw?.addressDetail || defaultSettings.addressDetail,
    hours: hours.length ? hours : defaultSettings.hours,
    socials: {
      instagram: raw?.socials?.instagram || "",
      facebook: raw?.socials?.facebook || "",
      youtube: raw?.socials?.youtube || "",
      linkedin: raw?.socials?.linkedin || "",
    },
  };
}
// ---------- Testimoni ----------
const TESTIMONIALS = "testimonials" as never;

type TestimonialDoc = {
  id: string;
  name: string;
  role: string;
  project: string;
  location: string;
  rating: number;
  comment: string;
  avatar?: MediaDoc;
};

function toTestimonial(d: TestimonialDoc): Testimonial {
  return {
    id: d.id,
    name: d.name,
    role: d.role,
    project: d.project,
    location: d.location,
    avatar: mediaUrl(d.avatar),
    rating: d.rating,
    comment: d.comment,
  };
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: TESTIMONIALS,
    depth: 1,
    limit: 100,
    sort: "createdAt",
  });
  return (docs as unknown as TestimonialDoc[]).map(toTestimonial);
}

export async function getTestimonialById(id: string) {
  const payload = await getPayload({ config });
  try {
    const doc = await payload.findByID({ collection: TESTIMONIALS, id, depth: 1 });
    return toTestimonial(doc as unknown as TestimonialDoc);
  } catch {
    return undefined;
  }
}

// ---------- Layanan ----------
const SERVICES = "services" as never;

type ServiceDoc = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  order?: number | null;
  image: MediaDoc;
  features?: { text: string }[] | null;
};

function toService(d: ServiceDoc): ServiceItem {
  return {
    id: d.id,
    slug: d.slug,
    title: d.title,
    subtitle: d.subtitle,
    description: d.description,
    icon: d.icon,
    order: d.order ?? 0,
    imageUrl: mediaUrl(d.image),
    features: (d.features ?? []).map((f) => f.text),
  };
}

export async function getServices(): Promise<ServiceItem[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: SERVICES,
    depth: 1,
    limit: 100,
    sort: "order",
  });
  return (docs as unknown as ServiceDoc[]).map(toService);
}

export async function getServiceById(id: string) {
  const payload = await getPayload({ config });
  try {
    const doc = await payload.findByID({ collection: SERVICES, id, depth: 1 });
    return toService(doc as unknown as ServiceDoc);
  } catch {
    return undefined;
  }
}

// ---------- FAQ ----------
const FAQS = "faqs" as never;

type FaqDoc = {
  id: string;
  question: string;
  answer: string;
  order?: number | null;
};

export type FaqEntry = FaqItem & { id: string; order: number };

function toFaq(d: FaqDoc): FaqEntry {
  return { id: d.id, q: d.question, a: d.answer, order: d.order ?? 0 };
}

export async function getFaqs(): Promise<FaqEntry[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: FAQS,
    depth: 0,
    limit: 100,
    sort: "order",
  });
  return (docs as unknown as FaqDoc[]).map(toFaq);
}

export async function getFaqById(id: string) {
  const payload = await getPayload({ config });
  try {
    const doc = await payload.findByID({ collection: FAQS, id, depth: 0 });
    return toFaq(doc as unknown as FaqDoc);
  } catch {
    return undefined;
  }
}
