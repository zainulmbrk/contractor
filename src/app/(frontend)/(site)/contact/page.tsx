import { Metadata } from "next";
import ContactComponent from "@/components/contact/Contact";
import FadeIn from "@/components/ui/FadeIn";
import { getSiteSettings, getFaqs } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hubungi Kami | Karya Abadi Bangunan - Jasa Kontraktor & Renovasi",
  description:
    "Konsultasi gratis proyek pembangunan dan renovasi rumah Anda bersama tim ahli Karya Abadi Bangunan. Lokasi BSD City, respon cepat via WhatsApp.",
  openGraph: {
    title: "Hubungi Karya Abadi Bangunan - Konsultasi & Estimasi Biaya Gratis",
    description:
      "Siap mewujudkan rumah impian Anda. Hubungi kami via WhatsApp, Telepon, atau kirimkan berkas RAB Anda.",
    type: "website",
  },
};

export default async function ContactPage() {
  const [settings, faqs] = await Promise.all([getSiteSettings(), getFaqs()]);
  return (
    <FadeIn direction="up" className="w-full">
      <ContactComponent settings={settings} faqs={faqs} />
    </FadeIn>
  );
}
