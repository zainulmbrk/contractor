import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { howItWorksData } from "@/lib/data/HomeData";

const HowItWorks = () => {
  return (
    <section className="bg-background py-16 w-full">
      <div className="max-w-7xl mx-auto px-5 w-full">
        {/* HEADER SECTION */}
        <SectionHeader
          badge="How It Works"
          title="Cara Kerja Kami"
          description="Proses transparan dan terstruktur dari awal hingga akhir untuk memastikan proyek impian Anda terwujud tanpa kendala."
          className="mb-12 md:mb-16"
        />

        {/* GRID STEPS CARD (4 KOLOM) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {howItWorksData.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group relative"
            >
              {/* IMAGE CONTAINER */}
              <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                ) : (
                  // Placeholder
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-semibold uppercase">
                    Gambar Step {item.step}
                  </div>
                )}

                {/* OVERLAY BADGE STEP */}
                <div className="absolute top-3 left-3 bg-primary-dark/90 text-white text-xs font-bold px-3 py-1.5 rounded-lg backdrop-blur-xs border border-white/10">
                  Langkah {item.step}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-primary-dark mb-2.5 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-text-body text-sm leading-relaxed flex-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
