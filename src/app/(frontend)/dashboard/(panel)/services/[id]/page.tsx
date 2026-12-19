import { notFound } from "next/navigation";
import { getServiceById } from "@/lib/cms";
import ServiceForm from "../ServiceForm";

export const dynamic = "force-dynamic";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = await getServiceById(id);
  if (!s) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-primary-dark">Edit Layanan</h1>
      <ServiceForm
        service={{
          id: String(s.id),
          title: s.title,
          subtitle: s.subtitle,
          description: s.description,
          icon: s.icon,
          order: s.order,
          features: s.features.join("\n"),
          imageUrl: s.imageUrl,
        }}
      />
    </div>
  );
}
