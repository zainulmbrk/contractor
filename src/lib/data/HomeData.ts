import {
  Brand,
  HowItWorksStep,
  Testimonial,
} from "./types";

export const brandData: Brand[] = [
  {
    id: 1,
    name: "Holcim / Dynamix",
    logoUrl: "/assets/images/brands/logoipsum-1.svg",
  },
  {
    id: 2,
    name: "Semen Indonesia",
    logoUrl: "/assets/images/brands/logoipsum-2.svg",
  },
  { id: 3, name: "Dulux", logoUrl: "/assets/images/brands/logoipsum-3.svg" },
  { id: 4, name: "Toto", logoUrl: "/assets/images/brands/logoipsum-4.svg" },
  {
    id: 5,
    name: "Ciputra Group",
    logoUrl: "/assets/images/brands/logoipsum-5.svg",
  },
  {
    id: 6,
    name: "Tiga Roda",
    logoUrl: "/assets/images/brands/logoipsum-6.svg",
  },
  {
    id: 7,
    name: "Tiga Roda",
    logoUrl: "/assets/images/brands/logoipsum-7.svg",
  },
  {
    id: 8,
    name: "Tiga Roda",
    logoUrl: "/assets/images/brands/logoipsum-8.svg",
  },
  {
    id: 9,
    name: "Tiga Roda",
    logoUrl: "/assets/images/brands/logoipsum-9.svg",
  },
  {
    id: 10,
    name: "Tiga Roda",
    logoUrl: "/assets/images/brands/logoipsum-10.svg",
  },
];

export const howItWorksData: HowItWorksStep[] = [
  {
    id: 1,
    step: "01",
    title: "Konsultasi",
    description:
      "Sampaikan kebutuhan, ide, dan estimasi anggaran Anda. Tim kami siap memberikan masukan teknis awal secara gratis.",
    imageUrl: "/assets/images/consultation.jpg",
  },
  {
    id: 2,
    step: "02",
    title: "RAB & Kontrak",
    description:
      "Penyusunan Rencana Anggaran Biaya (RAB) yang rinci dan transparan, dilanjutkan kesepakatan kontrak kerja yang sah.",
    imageUrl: "/assets/images/deal.jpg",
  },
  {
    id: 3,
    step: "03",
    title: "Pengerjaan Proyek",
    description:
      "Proses konstruksi/renovasi dijalankan oleh tim profesional sesuai dengan standar mutu, waktu, dan pengawasan berkala.",
    imageUrl: "/assets/images/works.jpg",
  },
  {
    id: 4,
    step: "04",
    title: "Serah Terima",
    description:
      "Pengecekan hasil akhir (quality check) bersama klien, dilanjutkan serah terima kunci beserta jaminan garansi pemeliharaan.",
    imageUrl: "/assets/images/key.jpg",
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Pemilik Rumah",
    project: "Pembangunan Rumah Tinggal 2 Lantai",
    location: "Jakarta Selatan",
    avatar: "/assets/images/kid-goku.jpg",
    rating: 5,
    comment:
      "FixYourHouse sangat transparan dari awal RAB sampai pengerjaan selesai. Estimasi waktu tepat dan tidak ada biaya tersembunyi. Hasil rumah sesuai 3D render!",
  },
  {
    id: 2,
    name: "Hendrik Wijaya",
    role: "Business Owner",
    project: "Renovasi Ruko & Fasad Komersial",
    location: "Tangerang",
    avatar: "/assets/images/kid-goku.jpg",
    rating: 5,
    comment:
      "Pengerjaan renovasi ruko kami selesai lebih cepat dari jadwal. Tim lapangannya komunikatif dan selalu memberikan laporan mingguan yang jelas.",
  },
  {
    id: 3,
    name: "Siti Rahmawati",
    role: "Pemilik Rumah",
    project: "Renovasi Dapur & Interior Modern",
    location: "Bekasi",
    avatar: "/assets/images/kid-goku.jpg",
    rating: 5,
    comment:
      "Sangat puas dengan garansi pemeliharaannya. Ada sedikit kendala di pipa setelah serah terima, tim langsung datang perbaiki tanpa biaya tambahan.",
  },
];