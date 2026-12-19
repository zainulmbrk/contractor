import Link from "next/link";
import Image from "next/image";
import { getServices } from "@/lib/cms";
import { getServiceIcon } from "@/lib/icons";
import DeleteDialog from "../DeleteDialog";
import { deleteService } from "./actions";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const items = await getServices();

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary-dark">Layanan</h1>
          <p className="text-sm text-text-muted">
            {items.length} layanan, ditampilkan berurutan menurut angka urutan.
          </p>
        </div>
        <Link
          href="/dashboard/services/new"
          className="bg-primary-dark hover:bg-primary text-white text-sm font-medium px-4 py-2 rounded-md"
        >
          + Tambah Layanan
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
        {items.map((s) => {
          const Icon = getServiceIcon(s.icon);
          return (
            <div key={s.id} className="flex items-center gap-4 p-4">
              <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                {s.imageUrl && (
                  <Image src={s.imageUrl} alt={s.title} fill className="object-cover" sizes="80px" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-primary-dark truncate flex items-center gap-2">
                  <Icon className="text-accent shrink-0" /> {s.title}
                </p>
                <p className="text-xs text-text-muted truncate">
                  Urutan {s.order} • {s.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0 text-sm">
                <Link
                  href={`/dashboard/services/${s.id}`}
                  className="font-semibold text-primary hover:text-accent"
                >
                  Edit
                </Link>
                <DeleteDialog
                  id={String(s.id)}
                  name={s.title}
                  noun="layanan"
                  action={deleteService}
                />
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <p className="p-8 text-center text-sm text-text-muted">Belum ada layanan.</p>
        )}
      </div>
    </div>
  );
}
