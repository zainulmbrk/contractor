import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import Button from "@/components/ui/Button";
import SectionHeader from "../ui/SectionHeader";
import CtaSection from "../ui/CtaSection";
import { getServices, getFaqs } from "@/lib/cms";
import FaqSection from "../ui/FaqSection";
import { getServiceIcon } from "@/lib/icons";

export default async function ServiceComponent() {
  const [services, faqs] = await Promise.all([getServices(), getFaqs()]);

  return (
    <main className="w-full bg-surface">
      {/* 1. HERO BANNER */}
      <section className="bg-primary-dark text-white py-16 relative overflow-hidden">
        <SectionHeader
          as="h1"
          badge="Layanan Profesional"
          title="Solusi Konstruksi & Renovasi Terpadu"
          description="Dapatkan hasil pengerjaan terbaik dengan jaminan ketepatan waktu, kualitas struktur yang kokoh, dan biaya transparan tanpa pembengkakan budget."
          theme="dark"
        />
      </section>

      {/* 2. SERVICES LIST SECTION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 space-y-16 md:space-y-24">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            const Icon = getServiceIcon(service.icon);

            return (
              <div
                key={service.id}
                id={service.slug}
                className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* IMAGE CONTAINER */}
                <div className="w-full lg:w-1/2">
                  <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden shadow-md border border-gray-100 group bg-gray-200">
                    {service.imageUrl && (
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/40 to-transparent" />

                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs p-3 rounded-xl text-accent text-2xl shadow-md">
                      <Icon />
                    </div>
                  </div>
                </div>

                {/* TEXT DETAILS */}
                <div className="w-full lg:w-1/2 space-y-5">
                  <div className="space-y-2">
                    <span className="text-accent font-bold text-xs md:text-sm tracking-widest uppercase">
                      {service.subtitle}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-primary-dark">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-text-body text-sm md:text-base leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {service.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-center gap-3 text-sm text-primary-dark font-medium"
                      >
                        <FaCheckCircle className="text-accent shrink-0 text-base" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                    >
                      <Button variant="outline" className="group">
                        <span>Konsultasi Layanan Ini</span>
                        <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-200" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          {services.length === 0 && (
            <p className="text-center text-text-muted">Belum ada layanan.</p>
          )}
        </div>
      </section>

      <FaqSection faqs={faqs} className="bg-slate-50" />

      {/* 3. CTA BOTTOM */}
      <CtaSection
        title="Butuh Penawaran RAB & Desain Gratis?"
        description="Sampaikan kebutuhan proyek Anda sekarang dan dapatkan estimasi biaya
            transparan dari tim Karya Abadi Bangunan."
        buttonText="Hubungi Kami Sekarang"
        buttonHref="/contact"
      />
    </main>
  );
}
