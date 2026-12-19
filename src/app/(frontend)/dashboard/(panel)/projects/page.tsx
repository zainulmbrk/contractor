import Link from "next/link";
import Image from "next/image";
import { getProjects } from "@/lib/cms";
import DeleteButton from "./DeleteButton";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-dark">Proyek</h1>
          <p className="text-sm text-text-muted">{projects.length} proyek di portofolio.</p>
        </div>
        <Link
          href="/dashboard/projects/new"
          className="bg-primary-dark hover:bg-primary text-white text-sm font-medium px-4 py-2 rounded-md"
        >
          + Tambah Proyek
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
        {projects.map((p) => (
          <div key={p.id} className="flex items-center gap-4 p-4">
            <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-gray-200 shrink-0">
              {p.imageUrl && (
                <Image src={p.imageUrl} alt={p.title} fill className="object-cover" sizes="80px" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-primary-dark truncate">{p.title}</p>
              <p className="text-xs text-text-muted truncate">
                {p.categoryLabel} • {p.location} • {p.year}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0 text-sm">
              <Link href={`/portfolio/${p.slug}`} target="_blank" className="text-text-muted hover:text-primary">
                Lihat
              </Link>
              <Link href={`/dashboard/projects/${p.id}`} className="font-semibold text-primary hover:text-accent">
                Edit
              </Link>
              <DeleteButton id={String(p.id)} title={p.title} />
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <p className="p-8 text-center text-sm text-text-muted">Belum ada proyek.</p>
        )}
      </div>
    </div>
  );
}
