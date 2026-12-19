import type { Metadata } from "next";
import ServiceComponent from "@/components/service/Service";
import FadeIn from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Layanan Kami | Karya Abadi Bangunan - Kontraktor & Renovasi Terpercaya",
  description:
    "Jasa pengerjaan konstruksi rumah baru, renovasi total, desain arsitektur 3D, hingga interior custom dengan estimasi biaya transparan.",
};

export default function ServicePage() {
  return (
    <FadeIn direction="up" className="w-full">
      <ServiceComponent />
    </FadeIn>
  );
}
