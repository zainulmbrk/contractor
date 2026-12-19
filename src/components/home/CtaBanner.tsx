import Link from "next/link";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import SectionHeader from "../ui/SectionHeader";
import { getSiteSettings } from "@/lib/cms";
import { buildWaLink } from "@/lib/whatsapp";

const CtaBanner = async () => {
  const settings = await getSiteSettings();
  const waLink = buildWaLink(
    settings.whatsapp,
    `Halo ${settings.companyName}, saya ingin konsultasi proyek konstruksi/renovasi.`,
  );

  return (
    <section className="bg-background text-primary-dark py-16 w-full relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 text-center relative z-10 flex flex-col items-center">
        <SectionHeader
          badge="Free Consultation"
          title="Siap Mewujudkan Bangunan Impian Anda Bersama Kami?"
          description={`Hubungi tim profesional ${settings.companyName} sekarang. Dapatkan estimasi biaya transparan dan diskusi denah proyek Anda tanpa dipungut biaya.`}
          className="mb-12 md:mb-16"
        />

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-emerald-600/30 transition-all duration-300"
          >
            <FaWhatsapp className="text-xl group-hover:scale-110 transition-transform" />
            <span>Chat via WhatsApp</span>
          </a>

          <Link
            href="/contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-dark hover:bg-primary text-white font-bold px-8 py-4 rounded-xl border border-white/20 transition-all duration-300 backdrop-blur-xs"
          >
            <span>Isi Form Konsultasi</span>
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-primary-dark">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Respon Cepat (Jam Kerja)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary-dark animate-pulse" />
            Survei Lokasi Gratis
          </span>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
