import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { ContactInfoItem, FaqItem } from "./types";
import type { SiteSettings } from "@/lib/cms";
import { buildWaLink } from "@/lib/whatsapp";

export const getContactInfo = (s: SiteSettings): ContactInfoItem[] => [
  {
    icon: FaPhoneAlt,
    title: "Telepon / Kantor",
    value: s.phone,
    href: `tel:${s.phone.replace(/[^\d+]/g, "")}`,
    desc: s.hours[0] ? `${s.hours[0].label}, ${s.hours[0].value}` : "",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp Respon Cepat",
    value: s.phone,
    href: buildWaLink(s.whatsapp, `Halo ${s.companyName}, saya ingin konsultasi proyek`),
    desc: "Layanan konsultasi cepat via Chat",
  },
  {
    icon: FaEnvelope,
    title: "Email Penawaran & RAB",
    value: s.email,
    href: `mailto:${s.email}`,
    desc: "Kirimkan dokumen/gambar kerja Anda",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Alamat Kantor Utama",
    value: s.address,
    href: "https://maps.google.com",
    desc: s.addressDetail,
  },
];

export const faqsData: FaqItem[] = [
  {
    q: "Apakah konsultasi dan survei lokasi dikenakan biaya?",
    a: "Konsultasi awal dan pembuatan estimasi kasar RAB via online sepenuhnya gratis. Untuk survei lokasi detail di area Jabodetabek juga gratis setelah kesepakatan awal.",
  },
  {
    q: "Bagaimana sistem pembayaran pengerjaan proyek?",
    a: "Kami menggunakan sistem pembayaran bertahap (termin) sesuai dengan progress fisik pengerjaan di lapangan yang tercantum dalam kontrak kerja resmi.",
  },
  {
    q: "Apakah ada garansi setelah pengerjaan selesai?",
    a: "Ya, kami memberikan garansi pemeliharaan (retensi) pasca-konstruksi untuk menjamin kualitas struktur dan mengatasi perbaikan jika terjadi kendala.",
  },
  {
    q: "Apakah saya bisa memakai desain rumah buatan sendiri?",
    a: "Sangat bisa. Tim teknis kami akan mengkaji gambar kerja atau denah yang Anda miliki untuk dihitung ulang kebutuhan RAB dan spesifikasi materialnya.",
  },
];