import { getPayload } from "payload";
import config from "@payload-config";
import type { PortfolioProjectDetail } from "@/lib/data/types";

// Sementara, sampai payload-types.ts bisa di-generate (supaya TypeScript tidak protes)
const PROJECTS = "projects" as never;

const categoryLabels: Record<string, string> = {
  "rumah-tinggal": "Rumah Tinggal",
  renovasi: "Renovasi",
  interior: "Interior Custom",
  komersial: "Komersial",
};

type MediaDoc = { url?: string | null } | string | null | undefined;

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

function mediaUrl(m: MediaDoc): string {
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