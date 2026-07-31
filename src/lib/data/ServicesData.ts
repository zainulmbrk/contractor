import { FaHome, FaTools, FaDraftingCompass, FaCouch } from "react-icons/fa";
import { DetailedService } from "./types";

export const detailedServicesData: DetailedService[] = [
  {
    id: "pembangunan-baru",
    icon: FaHome,
    title: "Pembangunan Rumah Baru",
    subtitle: "Solusi Konstruksi Dari Nol Hingga Kunci diserahkan",
    description:
      "Kami membangun rumah impian Anda sesuai dengan denah, standar struktur bangunan yang aman, dan material berkualitas tinggi yang disepakati dalam RAB.",
    imageUrl: "/assets/images/services/house-construction.jpg",
    features: [
      "Pekerjaan pondasi & struktur beton bertulang",
      "Pemasangan bata, plester, aci, & pengecatan",
      "Instalasi listrik & perpipaan (MEP) standar SNI",
      "Finishing atap, lantai, & saniter lengkap",
    ],
  },
  {
    id: "renovasi-bangunan",
    icon: FaTools,
    title: "Renovasi Rumah & Ruko",
    subtitle: "Peremajaan & Perluasan Ruang Bangunan",
    description:
      "Layanan perbaikan skala kecil hingga besar, mulai dari penambahan lantai/ruangan, perbaikan atap bocor, ubah fasad, hingga peremajaan total fungsi bangunan.",
    imageUrl: "/assets/images/services/renovation.jpg",
    features: [
      "Penambahan lantai (peningkatan tingkat bangunan)",
      "Ubah tampilan fasad (depan rumah) modern",
      "Perbaikan struktur rangka atap & bocoran",
      "Penataan ulang tata letak ruang (layout redesign)",
    ],
  },
  {
    id: "desain-3d",
    icon: FaDraftingCompass,
    title: "Desain Arsitektur & Visualisasi 3D",
    subtitle: "Gambar Kerja Presisi Sebelum Konstruksi Dimulai",
    description:
      "Hindari kesalahan bongkar-pasang di lapangan dengan memiliki perencanaan denah arsitektur dan gambar rendering 3D realistis sebelum proyek dikerjakan.",
    imageUrl: "/assets/images/services/3d.jpg",
    features: [
      "Denah tata letak ruang 2D presisi",
      "Render visualisasi 3D eksterior & interior",
      "Gambar kerja detail untuk acuan tukang",
      "Perhitungan Rencana Anggaran Biaya (RAB)",
    ],
  },
  {
    id: "interior-custom",
    icon: FaCouch,
    title: "Desain Interior & Custom Furniture",
    subtitle: "Maksimalkan Estetika & Fungsionalitas Ruangan",
    description:
      "Pembuatan kitchen set, wardrobe, backdrop TV, hingga penataan furniture custom untuk menghidupkan suasana ruangan hunian maupun area komersial Anda.",
    imageUrl: "/assets/images/services/interior.jpg",
    features: [
      "Pembuatan Kitchen Set & Kitchen Island",
      "Lemari pakaian (Wardrobe) custom fitted",
      "Partisi ruangan, backdrop TV, & wallpanel",
      "Pemilihan material HPL, Duco, & multiplek prima",
    ],
  },
];