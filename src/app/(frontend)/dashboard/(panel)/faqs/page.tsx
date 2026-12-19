import Link from "next/link";
import { getFaqs } from "@/lib/cms";
import DeleteDialog from "../DeleteDialog";
import { deleteFaq } from "./actions";

export const dynamic = "force-dynamic";

export default async function FaqsPage() {
  const items = await getFaqs();

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-dark">FAQ</h1>
          <p className="text-sm text-text-muted">
            {items.length} pertanyaan, ditampilkan di Beranda, Layanan, dan Kontak menurut angka urutan.
          </p>
        </div>
        <Link
          href="/dashboard/faqs/new"
          className="bg-primary-dark hover:bg-primary text-white text-sm font-medium px-4 py-2 rounded-md"
        >
          + Tambah FAQ
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
        {items.map((f) => (
          <div key={f.id} className="flex items-start gap-4 p-4">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-bold text-primary-dark">
                <span className="text-xs text-text-muted font-semibold mr-2">#{f.order}</span>
                {f.q}
              </p>
              <p className="text-sm text-text-body line-clamp-2">{f.a}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0 text-sm pt-1">
              <Link
                href={`/dashboard/faqs/${f.id}`}
                className="font-semibold text-primary hover:text-accent"
              >
                Edit
              </Link>
              <DeleteDialog id={String(f.id)} name={f.q} noun="FAQ" action={deleteFaq} />
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="p-8 text-center text-sm text-text-muted">Belum ada FAQ.</p>
        )}
      </div>
    </div>
  );
}
