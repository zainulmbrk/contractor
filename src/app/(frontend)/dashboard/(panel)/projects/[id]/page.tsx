import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { mediaUrl, type MediaDoc } from "@/lib/cms";
import ProjectForm, { type ProjectFormValues } from "../ProjectForm";

export const dynamic = "force-dynamic";

type Raw = {
  id: string;
  title: string;
  slug: string;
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

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payload = await getPayload({ config });

  let raw: Raw | null = null;
  try {
    raw = (await payload.findByID({
      collection: "projects" as never,
      id,
      depth: 2,
    })) as unknown as Raw;
  } catch {
    raw = null;
  }
  if (!raw) notFound();

  const project: ProjectFormValues = {
    id: String(raw.id),
    title: raw.title,
    slug: raw.slug,
    category: raw.category,
    location: raw.location,
    year: raw.year,
    duration: raw.duration ?? "",
    landArea: raw.landArea ?? "",
    buildingArea: raw.buildingArea ?? "",
    description: raw.description,
    challenge: raw.challenge ?? "",
    solution: raw.solution ?? "",
    features: (raw.features ?? []).map((f) => f.text).join("\n"),
    imageUrl: mediaUrl(raw.image),
    gallery: (raw.gallery ?? [])
      .map((g, index) => ({ index, url: mediaUrl(g.image) }))
      .filter((g) => g.url),
  };

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-primary-dark">Edit Proyek</h1>
      <ProjectForm project={project} />
    </div>
  );
}
