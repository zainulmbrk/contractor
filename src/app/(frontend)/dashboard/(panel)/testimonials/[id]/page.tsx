import { notFound } from "next/navigation";
import { getTestimonialById } from "@/lib/cms";
import TestimonialForm from "../TestimonialForm";

export const dynamic = "force-dynamic";

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const t = await getTestimonialById(id);
  if (!t) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-primary-dark">Edit Testimoni</h1>
      <TestimonialForm
        testimonial={{
          id: String(t.id),
          name: t.name,
          role: t.role,
          project: t.project,
          location: t.location,
          rating: t.rating,
          comment: t.comment,
          avatarUrl: t.avatar,
        }}
      />
    </div>
  );
}
