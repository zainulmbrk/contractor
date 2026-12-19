import Hero from "@/components/home/Hero";
import OurService from "@/components/home/OurService";
import OurProject from "@/components/home/OurProject";
import HowItWorks from "@/components/home/HowItWorks";
import BrandSection from "@/components/home/BrandSection";
import Testimonials from "@/components/home/Testimonials";
import CtaBanner from "@/components/home/CtaBanner";
import FadeIn from "@/components/ui/FadeIn";
import FaqSection from "@/components/ui/FaqSection";
import { getProjects, getServices, getFaqs } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, services, faqs] = await Promise.all([
    getProjects(),
    getServices(),
    getFaqs(),
  ]);

  return (
    <main className="w-full min-h-screen bg-slate-50 overflow-x-hidden">
      <Hero />
      <BrandSection />
      <FadeIn direction="up" className="w-full">
        <OurService services={services} />
      </FadeIn>
      <FadeIn direction="up" className="w-full">
        <OurProject projects={projects} />
      </FadeIn>
      <FadeIn direction="up" className="w-full">
        <HowItWorks />
      </FadeIn>
      <FadeIn direction="up" className="w-full">
        <Testimonials />
      </FadeIn>
      <FadeIn direction="up" className="w-full">
        <FaqSection faqs={faqs} />
      </FadeIn>
      <FadeIn direction="up" className="w-full">
        <CtaBanner />
      </FadeIn>
    </main>
  );
}
