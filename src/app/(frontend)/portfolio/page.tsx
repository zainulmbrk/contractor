import PortfolioComponent from "@/components/portfolio/Portfolio";
import FadeIn from "@/components/ui/FadeIn";

const Portfolio = () => {
  return (
    <FadeIn direction="up" className="w-full">
      <PortfolioComponent />;
    </FadeIn>
  );
};

export default Portfolio;
