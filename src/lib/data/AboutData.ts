import {
  FaHardHat,
  FaHandshake,
  FaCalculator,
  FaShieldAlt,
  FaBuilding,
  FaUsers,
  FaSmile,
} from "react-icons/fa";
import { StatItem, ValueItem } from "./types";

export const statsData: StatItem[] = [
  { id: 1, count: "150+", label: "Proyek Selesai", icon: FaBuilding },
  { id: 2, count: "10+", label: "Tahun Pengalaman", icon: FaHardHat },
  { id: 3, count: "98%", label: "Klien Puas", icon: FaSmile },
  { id: 4, count: "35+", label: "Tim Profesional", icon: FaUsers },
];

export const valuesData: ValueItem[] = [
  {
    icon: FaCalculator,
    title: "Transparansi Biaya",
    description:
      "RAB terperinci tanpa biaya tersembunyi. Setiap rupiah yang Anda keluarkan tercatat jelas sesuai spesifikasi material.",
  },
  {
    icon: FaShieldAlt,
    title: "Garansi Pemeliharaan",
    description:
      "Kami memberikan jaminan garansi pasca-konstruksi untuk memastikan struktur dan hasil akhir aman serta tahan lama.",
  },
  {
    icon: FaHandshake,
    title: "Tepat Waktu & Mutu",
    description:
      "Komitmen penuh terhadap jadwal pengerjaan (time-frame) dan standar kualitas bangunan tanpa mengorbankan keamanan.",
  },
];

export const storyChecklist: string[] = [
  "Tenaga ahli & tukang berpengalaman terverifikasi",
  "Perencanaan 3D & denah terstruktur sebelum pengerjaan",
  "Laporan perkembangan proyek secara berkala kepada klien",
];