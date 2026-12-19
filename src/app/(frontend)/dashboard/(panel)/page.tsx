import Link from "next/link";
import { getProjects } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function DashboardHome() {
  const projects = await getProjects();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-dark">Ringkasan</h1>
        <p className="text-sm text-text-muted">
          Kelola konten website dari sini.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <p className="text-xs uppercase font-semibold text-text-muted">
            Total Proyek
          </p>
          <p className="text-3xl font-bold text-primary-dark mt-1">
            {projects.length}
          </p>
        </div>
        <Link
          href="/dashboard/settings"
          className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
        >
          <p className="text-xs uppercase font-semibold text-text-muted">
            Pengaturan Situs
          </p>
          <p className="text-sm text-primary-dark font-semibold mt-2">
            Ubah kontak, alamat, jam operasional →
          </p>
        </Link>
      </div>
    </div>
  );
}
