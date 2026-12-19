import Link from "next/link";
import { getTestimonials } from "@/lib/cms";
import DeleteDialog from "../DeleteDialog";
import { deleteTestimonial } from "./actions";

export const dynamic = "force-dynamic";

export default async function TestimonialsPage() {
  const items = await getTestimonials();

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-dark">Testimoni</h1>
          <p className="text-sm text-text-muted">{items.length} testimoni ditampilkan di beranda.</p>
        </div>
        <Link
          href="/dashboard/testimonials/new"
          className="bg-primary-dark hover:bg-primary text-white text-sm font-medium px-4 py-2 rounded-md"
        >
          + Tambah Testimoni
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
        {items.map((t) => (
          <div key={t.id} className="flex items-start gap-4 p-4">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-bold text-primary-dark truncate">
                {t.name}{" "}
                <span className="text-amber-400 text-sm">{"★".repeat(t.rating)}</span>
              </p>
              <p className="text-xs text-text-muted truncate">
                {t.role} • {t.location} • {t.project}
              </p>
              <p className="text-sm text-text-body line-clamp-2">{t.comment}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0 text-sm pt-1">
              <Link
                href={`/dashboard/testimonials/${t.id}`}
                className="font-semibold text-primary hover:text-accent"
              >
                Edit
              </Link>
              <DeleteDialog
                id={String(t.id)}
                name={t.name}
                noun="testimoni"
                action={deleteTestimonial}
              />
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="p-8 text-center text-sm text-text-muted">Belum ada testimoni.</p>
        )}
      </div>
    </div>
  );
}
