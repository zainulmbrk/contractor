import { PortfolioProjectDetail, CategoryOption } from "./types";

export const portfolioProjectsData: PortfolioProjectDetail[] = [
  {
    id: 1,
    slug: "modern-minimalist-house",
    title: "Modern Minimalist House",
    category: "rumah-tinggal",
    categoryLabel: "Rumah Tinggal",
    location: "BSD City, Tangerang Selatan",
    year: "2024",
    imageUrl: "/assets/images/projects/house.jpg",
    description:
      "Proyek pembangunan rumah tinggal 2 lantai dari nol dengan mengusung konsep modern minimalis. Klien menginginkan sirkulasi udara yang maksimal serta pencahayaan alami untuk menghemat konsumsi energi harian.",
    duration: "6 Bulan",
    landArea: "150 m²",
    buildingArea: "220 m²",
    challenge:
      "Lahan memiliki kontur tanah yang sedikit miring serta batasan jarak antar bangunan tetangga yang cukup rapat. Diperlukan perencanaan fondasi dan struktur dinding penahan yang ekstra presisi.",
    solution:
      "Kami menerapkan struktur fondasi bore pile dengan sistem waterproofing bertingkat pada area dinding batas tanah. Selain itu, kami merancang inner courtyard (taman tengah) untuk memaksimalkan void cahaya dan ventilasi silang.",
    gallery: [
      "/assets/images/projects/house.jpg",
      "/assets/images/services/renovation.jpg",
      "/assets/images/services/interior.jpg",
    ],
    features: [
      "Pembangunan struktur beton bertulang standar SNI",
      "Pemasangan lantai granit tile 80x80 cm",
      "Sistem kelistrikan tersembunyi dengan smart switch",
      "Penataan taman dalam rumah (inner courtyard)",
      "Finishing cat eksterior weatherproof grade tinggi",
    ],
  },
  {
    id: 2,
    slug: "renovasi-fasad-interior-ruko",
    title: "Renovasi Fasad & Interior Ruko",
    category: "renovasi",
    categoryLabel: "Renovasi",
    location: "Gading Serpong, Tangerang",
    year: "2024",
    imageUrl: "/assets/images/services/renovation.jpg",
    description:
      "Peremajaan total fasad ruko komersial dan penataan interior kantor gaya kontemporer.",
    duration: "3 Bulan",
    landArea: "90 m²",
    buildingArea: "180 m²",
    challenge:
      "Waktu pengerjaan yang sangat terbatas karena ruko harus segera beroperasi kembali.",
    solution:
      "Menggunakan material modular siap pasang serta pembagian tim kerja shift malam.",
    gallery: [
      "/assets/images/services/renovation.jpg",
      "/assets/images/projects/house.jpg",
    ],
    features: [
      "Penggantian kaca fasad curtain wall",
      "Penataan ulang layout partisi gypsum",
      "Pemasangan plafon akustik",
    ],
  },
  {
    id: 3,
    slug: "luxury-kitchen-living-area",
    title: "Luxury Kitchen & Living Area",
    category: "interior",
    categoryLabel: "Interior Custom",
    location: "Pondok Indah, Jakarta Selatan",
    year: "2023",
    imageUrl: "/assets/images/services/interior.jpg",
    description:
      "Pengerjaan kitchen set custom berbahan duco & multiplek dengan island table marmer sintetis.",
    duration: "2 Bulan",
    landArea: "-",
    buildingArea: "60 m²",
    challenge: "Memastikan presisi ukuran ruang yang melengkung tanpa celah.",
    solution: "Pembuatan mock-up 1:1 dan pemotongan laser presisi.",
    gallery: ["/assets/images/services/interior.jpg"],
    features: [
      "Custom Cabinet Duco Finish",
      "Sistem engsel soft-close Blum",
      "Lampu LED strip warm white tersembunyi",
    ],
  },
  {
    id: 4,
    slug: "villa-tropis-2-lantai",
    title: "Villa Tropis 2 Lantai",
    category: "rumah-tinggal",
    categoryLabel: "Rumah Tinggal",
    location: "Canggu, Bali",
    year: "2023",
    imageUrl: "/assets/images/projects/villa.jpg",
    description:
      "Konstruksi villa tropis dengan area kolam renang terbuka dan penggunaan kayu sintetis tahan cuaca.",
    duration: "8 Bulan",
    landArea: "300 m²",
    buildingArea: "350 m²",
    challenge:
      "Kelembaban tinggi daerah pesisir yang rentan merusak struktur kayu.",
    solution:
      "Penggunaan kayu sintetis wpc anti rayap dan tahan cuaca ekstrim.",
    gallery: ["/assets/images/projects/villa.jpg"],
    features: [
      "Kolam renang overflow",
      "Dek kayu WPC outdoor",
      "Atap sirap sintetis",
    ],
  },
  {
    id: 5,
    slug: "cafe-coffee-shop-modern",
    title: "Cafe & Coffee Shop Modern",
    category: "komersial",
    categoryLabel: "Komersial",
    location: "Bandung, Jawa Barat",
    year: "2023",
    imageUrl: "/assets/images/cafe.jpg",
    description:
      "Pembangunan area komersial industrial-modern dengan struktur baja ekspos dan pencahayaan hangat.",
    duration: "4 Bulan",
    landArea: "200 m²",
    buildingArea: "150 m²",
    challenge:
      "Sistem pembuangan limbah minyak dapur kotor (grease trap) di lahan terbatas.",
    solution: "Pemasangan instalasi bio-filter grease trap bawah tanah.",
    gallery: ["/assets/images/cafe.jpg"],
    features: [
      "Struktur baja WF ekspos",
      "Lantai acian semen poles (polished concrete)",
      "Instalasi kelistrikan daya tinggi",
    ],
  },
  {
    id: 6,
    slug: "renovasi-total-peninggian-lantai",
    title: "Renovasi Total & Peninggian Lantai",
    category: "renovasi",
    categoryLabel: "Renovasi",
    location: "Kebayoran Baru, Jakarta Selatan",
    year: "2022",
    imageUrl: "/assets/images/projects/renovation2.jpg",
    description:
      "Peninggian fondasi lantai dari risiko banjir serta perombakan struktur atap dan fasad utama.",
    duration: "5 Bulan",
    landArea: "120 m²",
    buildingArea: "180 m²",
    challenge:
      "Meninggikan lantai bangunan lama tanpa merusak struktur dinding eksisting.",
    solution: "Sistem suntik fondasi (jack pile) dan perkuatan kolom struktur.",
    gallery: ["/assets/images/projects/renovation2.jpg"],
    features: [
      "Peninggian peil lantai +80 cm",
      "Penggantian rangka atap baja ringan",
      "Sistem drainase tertutup",
    ],
  },
];

// Helper function untuk mencari proyek berdasarkan slug
export const getProjectBySlug = (slug: string) => {
  return portfolioProjectsData.find((p) => p.slug === slug);
};

export const portfolioCategoriesData: CategoryOption[] = [
  { key: "all", label: "Semua Proyek" },
  { key: "rumah-tinggal", label: "Rumah Tinggal" },
  { key: "renovasi", label: "Renovasi" },
  { key: "interior", label: "Interior Custom" },
  { key: "komersial", label: "Komersial" },
];