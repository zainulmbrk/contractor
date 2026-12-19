import PortfolioComponent from "@/components/portfolio/Portfolio";
import FadeIn from "@/components/ui/FadeIn";
import { getProjects } from "@/lib/cms";

export const dynamic = "force-dynamic";

const Portfolio = async () => {
  const projects = await getProjects();
  return (
    <FadeIn direction="up" className="w-full">
      <PortfolioComponent projects={projects} />
    </FadeIn>
  );
};

export default Portfolio;
