import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { ContactInfoItem, FaqItem } from "./types";

export const contactInfoData: ContactInfoItem[] = [
  {
    icon: FaPhoneAlt,
    title: "Telepon / Kantor",
    value: "+62 812-3456-7890",
    href: "tel:+6281234567890",
    desc: "Senin - Sabtu, 08.00 - 17.00 WIB",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp Respon Cepat",
    value: "+62 812-3456-7890",
    href: "https://wa.me/6281234567890?text=Halo%20Karya Abadi Bangunan,%20saya%20ingin%20konsultasi%20proyek",
    desc: "Layanan konsultasi cepat via Chat",
  },
  {
    icon: FaEnvelope,
    title: "Email Penawaran & RAB",
    value: "halo@Karya Abadi Bangunan.id",
    href: "mailto:halo@Karya Abadi Bangunan.id",
    desc: "Kirimkan dokumen/gambar kerja Anda",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Alamat Kantor Utama",
    value: "Jl. Boulevard Barat No. 88, BSD City",
    href: "https://maps.google.com",
    desc: "Tangerang Selatan, Banten 15331",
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