import { getFaqs } from "@/lib/cms";
import FaqForm from "../FaqForm";

export const dynamic = "force-dynamic";

export default async function NewFaqPage() {
  const faqs = await getFaqs();
  const nextOrder = faqs.reduce((max, f) => Math.max(max, f.order), 0) + 1;

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-primary-dark">Tambah FAQ</h1>
      <FaqForm defaultOrder={nextOrder} />
    </div>
  );
}
