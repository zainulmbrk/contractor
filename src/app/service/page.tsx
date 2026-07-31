import ServiceComponent from "@/components/service/Service";
import FadeIn from "@/components/ui/FadeIn";
const ServicePage = () => {
  return (
    <FadeIn direction="up" className="w-full">
      <ServiceComponent />;
    </FadeIn>
  );
};

export default ServicePage;
