import type { Metadata } from "next";
import PortfolioComponent from "@/components/portfolio/Portfolio";
import FadeIn from "@/components/ui/FadeIn";
import { getProjects } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portofolio | Karya Abadi Bangunan - Kontraktor & Renovasi",
  description:
    "Jelajahi proyek pembangunan rumah baru, renovasi total, dan interior custom yang telah diselesaikan tim Karya Abadi Bangunan.",
};

export default async function Portfolio() {
  const projects = await getProjects();
  return (
    <FadeIn direction="up" className="w-full">
      <PortfolioComponent projects={projects} />
    </FadeIn>
  );
}
