import AboutPage from "@/components/about/About";
import FadeIn from "@/components/ui/FadeIn";
const About = () => {
  return (
    <FadeIn direction="up" className="w-full">
      <AboutPage />;
    </FadeIn>
  );
};

export default About;
