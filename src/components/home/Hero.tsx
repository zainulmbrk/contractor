"use client";

import { motion } from "framer-motion";
import { SlBadge } from "react-icons/sl";
import Button from "../ui/Button";
import Link from "next/link";

const Hero = () => {
  return (
    <section
      className="relative flex flex-col bg-cover bg-center w-full items-center justify-center h-[768px]"
      style={{ backgroundImage: "url('/assets/images/hero-bg2.jpg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

      <div className="flex flex-col gap-16 max-w-7xl mx-auto px-5 w-full">
        {/* TEXT CONTENT CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col gap-4 text-white lg:max-w-[1344px]"
        >
          {/* BADGE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-2 items-center"
          >
            <SlBadge className="lg:text-2xl text-xl text-accent" />
            <span className="lg:text-xl text-lg font-semibold leading-subhead uppercase">
              Kontraktor Bergaransi & Terpercaya
            </span>
          </motion.div>

          {/* HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:text-7xl md:text-5xl text-4xl font-black uppercase leading-heading"
          >
            Mewujudkan Bangunan Impian Anda Tepat Waktu & Sesuai Anggaran.
          </motion.h1>

          {/* SUBHEADLINE */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="lg:text-xl text-lg font-semibold leading-subhead text-gray-200"
          >
            Jasa konstruksi profesional untuk bangun baru, renovasi, dan
            perhitungan RAB transparan.
          </motion.p>
        </motion.div>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex lg:gap-16 gap-4 z-50 w-fit"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="text-white hover:bg-accent-hover"
              >
                Minta Penawaran
              </Button>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/portfolio">
              <Button
                size="lg"
                variant="primary"
                className="text-white hover:bg-primary-hover"
              >
                Lihat Portofolio
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex lg:gap-16 gap-8 text-white z-50"
        >
          {[
            { value: "10+", label: "Tahun Pengalaman" },
            { value: "50+", label: "Proyek Selesai" },
            { value: "99+", label: "Anggota Tim" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="flex flex-col gap-1 border-l-2 border-muted pl-4"
            >
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
