import Image from "next/image";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaRulerCombined,
  FaClock,
  FaCheckCircle,
  FaArrowLeft,
  FaWhatsapp,
} from "react-icons/fa";
import Button from "@/components/ui/Button";
import { getSiteSettings } from "@/lib/cms";
import { buildWaLink } from "@/lib/whatsapp";

// Type definition for data
export interface ProjectData {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  duration: string;
  landArea: string;
  buildingArea: string;
  heroImage: string;
  description: string;
  challenge: string;
  solution: string;
  gallery: string[];
  features: string[];
}

interface PortfolioDetailProps {
  project: ProjectData;
}

export default async function PortfolioDetail({
  project,
}: PortfolioDetailProps) {
  const settings = await getSiteSettings();
  return (
    <main className="w-full bg-slate-50 min-h-screen pb-20">
      {/* 1. HERO BANNER WITH BACK BUTTON */}
      <section className="bg-primary-dark text-white py-12 md:py-16 relative">
        <div className="max-w-7xl mx-auto px-5">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs md:text-sm text-text-muted hover:text-accent transition-colors mb-6"
          >
            <FaArrowLeft />
            <span>Kembali ke Portofolio</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-accent font-bold text-xs md:text-sm tracking-widest uppercase bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                {project.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold mt-3 leading-tight">
                {project.title}
              </h1>
            </div>

            <div className="flex items-center gap-2 text-xs md:text-sm text-text-muted">
              <FaMapMarkerAlt className="text-accent" />
              <span>{project.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROJECT OVERVIEW & SPECS */}
      <section className="max-w-7xl mx-auto px-5 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-md grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <FaCalendarAlt className="text-accent text-xl mx-auto mb-2" />
            <p className="text-xs text-text-muted uppercase font-semibold">
              Tahun
            </p>
            <p className="text-base font-bold text-primary-dark">
              {project.year}
            </p>
          </div>
          <div className="space-y-1">
            <FaClock className="text-accent text-xl mx-auto mb-2" />
            <p className="text-xs text-text-muted uppercase font-semibold">
              Durasi
            </p>
            <p className="text-base font-bold text-primary-dark">
              {project.duration}
            </p>
          </div>
          <div className="space-y-1">
            <FaRulerCombined className="text-accent text-xl mx-auto mb-2" />
            <p className="text-xs text-text-muted uppercase font-semibold">
              Luas Tanah
            </p>
            <p className="text-base font-bold text-primary-dark">
              {project.landArea}
            </p>
          </div>
          <div className="space-y-1">
            <FaRulerCombined className="text-accent text-xl mx-auto mb-2" />
            <p className="text-xs text-text-muted uppercase font-semibold">
              Luas Bangunan
            </p>
            <p className="text-base font-bold text-primary-dark">
              {project.buildingArea}
            </p>
          </div>
        </div>
      </section>

      {/* 3. MAIN GALLERY & DETAILS */}
      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT COLUMN: MAIN IMAGE & STORY */}
          <div className="lg:col-span-8 space-y-8">
            {/* MAIN IMAGE WITH OVERLAY */}
            <div className="relative h-80 sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* DESCRIPTION */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 space-y-4">
              <h2 className="text-xl font-bold text-primary-dark">
                Deskripsi Proyek
              </h2>
              <p className="text-text-body text-sm md:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* CHALLENGE & SOLUTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-3">
                <h3 className="text-base font-bold text-accent">
                  Tantangan Proyek
                </h3>
                <p className="text-text-body text-xs md:text-sm leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-3">
                <h3 className="text-base font-bold text-emerald-600">
                  Solusi Teknikal
                </h3>
                <p className="text-text-body text-xs md:text-sm leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* GALLERY GRID */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-primary-dark">
                Galeri Hasil Pengerjaan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.gallery.map((img: string, idx: number) => (
                  <div
                    key={idx}
                    className="relative h-48 rounded-xl overflow-hidden shadow-xs border border-gray-100"
                  >
                    <Image
                      src={img}
                      alt={`${project.title} foto ${idx + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SCOPE & CONSULTATION CARD */}
          <div className="lg:col-span-4 space-y-6">
            {/* SCOPE OF WORK */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
              <h3 className="text-lg font-bold text-primary-dark border-b border-gray-100 pb-3">
                Cakupan Pekerjaan
              </h3>
              <ul className="space-y-3">
                {project.features.map((feat: string, idx: number) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-xs md:text-sm text-text-body"
                  >
                    <FaCheckCircle className="text-accent shrink-0 text-base mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA SIDEBAR BOX */}
            <div className="bg-primary-dark text-white p-6 rounded-2xl space-y-4 relative overflow-hidden">
              <h3 className="text-lg font-bold">
                Tertarik Punya Rumah Seperti Ini?
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Konsultasikan konsep rumah impian Anda dengan tim arsitek dan
                teknis kami. Gratis estimasi RAB awal!
              </p>
              <Link
                href={buildWaLink(
                  settings.whatsapp,
                  `Halo ${settings.companyName}, saya tertarik dengan konsep proyek ${project.title}`,
                )}
                target="_blank"
                className="block pt-2"
              >
                <Button
                  variant="primary"
                  className="w-full justify-center gap-2"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Tanya Proyek Ini</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
