import { getServices } from "@/lib/cms";
import ServiceForm from "../ServiceForm";

export const dynamic = "force-dynamic";

export default async function NewServicePage() {
  const services = await getServices();
  const nextOrder = services.reduce((max, s) => Math.max(max, s.order), 0) + 1;

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-primary-dark">Tambah Layanan</h1>
      <ServiceForm defaultOrder={nextOrder} />
    </div>
  );
}
