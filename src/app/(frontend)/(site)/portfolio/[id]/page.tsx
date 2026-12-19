import { notFound } from "next/navigation";
import PortfolioDetail from "@/components/portfolio/PortfolioDetail";
import { getProjectBySlug } from "@/lib/data/PortfolioData";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.id);

  if (!project)
    return { title: "Proyek Tidak Ditemukan | Karya Abadi Bangunan" };

  return {
    title: `${project.title} | Portofolio Karya Abadi Bangunan`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = await params;

  // resolvedParams.id (slug)
  const project = getProjectBySlug(resolvedParams.id);

  if (!project) {
    notFound();
  }

  //mapping
  const formattedProject = {
    ...project,
    id: String(project.id),
    category: project.categoryLabel,
    heroImage: project.imageUrl,
  };

  return <PortfolioDetail project={formattedProject} />;
}
