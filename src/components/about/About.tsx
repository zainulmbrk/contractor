import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import SectionHeader from "../ui/SectionHeader";
import { statsData, valuesData, storyChecklist } from "@/lib/data/AboutData";
import CtaSection from "../ui/CtaSection";

export const metadata = {
  title:
    "Tentang Kami | Karya Abadi Bangunan - Kontraktor & Renovasi Terpercaya",
  description:
    "Mengenal lebih dekat Karya Abadi Bangunan, penyedia jasa konstruksi, pembangunan rumah baru, dan renovasi dengan standar profesional dan transparan.",
};

export default function AboutPage() {
  return (
    <main className="w-full bg-surface">
      {/* 1. HERO BANNER SECTION */}
      <section className="bg-primary-dark text-white py-16 relative overflow-hidden">
        <SectionHeader
          as="h1"
          badge="Tentang Karya Abadi Bangunan"
          title="Membangun Hunian Impian dengan Standar Kualitas Tanpa Kompromi"
          description="Dari perencanaan denah hingga penyerahan kunci, kami hadir sebagai mitra konstruksi yang mengedepankan kejujuran, efisiensi biaya, dan hasil yang presisi."
          theme="dark"
        />
      </section>

      {/* 2. STORY & VISION SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative h-80 md:h-[450px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <Image
                src="/assets/images/tim.jpg"
                alt="Tim Karya Abadi Bangunan di Lapangan"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/50 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-2 md:right-6 bg-accent text-white p-5 rounded-2xl shadow-xl hidden sm:block max-w-xs">
              <p className="text-2xl font-bold">10+ Tahun</p>
              <p className="text-xs text-white/90">
                Pengalaman melayani jasa konstruksi & renovasi hunian.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <span className="text-accent font-bold text-xs md:text-sm tracking-widest uppercase">
              Cerita Kami
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-primary-dark leading-snug">
              Solusi Konstruksi Terpercaya Tanpa Khawatir Pembengkakan Biaya
            </h2>
            <p className="text-text-body text-sm md:text-base leading-relaxed">
              <strong>Karya Abadi Bangunan</strong> didirikan atas dasar
              kebutuhan masyarakat akan jasa kontraktor yang jujur dan
              profesional. Banyak pemilik rumah merasa khawatir dengan biaya
              membengkak, pengerjaan molor, atau kualitas material yang tidak
              sesuai janji.
            </p>
            <p className="text-text-body text-sm md:text-base leading-relaxed">
              Kami mengubah standar tersebut dengan menghadirkan alur kerja
              berbasis teknologi, estimasi biaya (RAB) yang transparan, serta
              pengawasan mutu berkala oleh teknisi dan arsitek berpengalaman.
            </p>

            <ul className="space-y-3 pt-2">
              {storyChecklist.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-sm text-primary-dark font-medium"
                >
                  <FaCheckCircle className="text-accent shrink-0 text-base" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. STATS BAR */}
      <section className="bg-primary-dark text-white py-12 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {statsData.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="space-y-2">
                <Icon className="text-3xl text-accent mx-auto mb-2" />
                <div className="text-3xl md:text-4xl font-extrabold tracking-tight">
                  {stat.count}
                </div>
                <div className="text-xs md:text-sm text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5">
          <SectionHeader
            badge="Komitmen Kami"
            title="Mengapa Memilih Karya Abadi Bangunan?"
            description="Prinsip kerja yang kami pegang teguh dalam setiap pengerjaan
              proyek."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valuesData.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col items-start space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent text-2xl">
                    <Icon />
                  </div>
                  <h3 className="text-xl font-bold text-primary-dark">
                    {val.title}
                  </h3>
                  <p className="text-text-body text-sm leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <CtaSection
        title="Ingin Diskusi Proyek Rumah Anda?"
        description="Tim teknis kami siap membantu menghitung estimasi biaya dan
            konsultasi denah secara gratis."
        buttonText="Konsultasi Sekarang"
        buttonHref="/contact"
      />
    </main>
  );
}
