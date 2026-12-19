import { notFound } from "next/navigation";
import { getFaqById } from "@/lib/cms";
import FaqForm from "../FaqForm";

export const dynamic = "force-dynamic";

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const f = await getFaqById(id);
  if (!f) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-primary-dark">Edit FAQ</h1>
      <FaqForm faq={{ id: String(f.id), question: f.q, answer: f.a, order: f.order }} />
    </div>
  );
}
