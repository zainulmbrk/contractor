import type { Metadata } from "next";
import AboutPage from "@/components/about/About";
import FadeIn from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Tentang Kami | Karya Abadi Bangunan - Kontraktor & Renovasi Terpercaya",
  description:
    "Mengenal lebih dekat Karya Abadi Bangunan, penyedia jasa konstruksi, pembangunan rumah baru, dan renovasi dengan standar profesional dan transparan.",
};

export default function About() {
  return (
    <FadeIn direction="up" className="w-full">
      <AboutPage />
    </FadeIn>
  );
}
