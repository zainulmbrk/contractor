"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaTag,
  FaArrowRight,
} from "react-icons/fa";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeader from "../ui/SectionHeader";
import {
  portfolioProjectsData,
  portfolioCategoriesData,
} from "@/lib/data/PortfolioData";
import CtaSection from "../ui/CtaSection";
import type { PortfolioProjectDetail } from "@/lib/data/types";

export default function PortfolioComponent({
  projects,
}: {
  projects: PortfolioProjectDetail[];
}) {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  return (
    <main className="w-full bg-surface min-h-screen">
      {/* 1. HERO BANNER */}
      <section className="bg-primary-dark text-white py-16 relative overflow-hidden">
        <SectionHeader
          as="h1"
          badge="Portofolio Pekerjaan"
          title="Karya & Bukti Nyata Kualitas Kami"
          description="Jelajahi berbagai proyek pembangunan rumah baru, renovasi total, hingga interior custom yang telah diselesaikan oleh tim profesional Karya Abadi Bangunan."
          theme="dark"
        />
      </section>

      {/* 2. FILTER & GALLERY SECTION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-center justify-center flex-wrap gap-2 md:gap-3 mb-10 md:mb-14">
            {portfolioCategoriesData.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === cat.key
                    ? "bg-primary text-white shadow-md scale-105"
                    : "bg-white text-text-body hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filteredProjects.map((project, idx) => (
              <FadeIn
                key={project.id}
                direction="up"
                delay={idx * 0.1}
                className="h-full"
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col h-full cursor-pointer"
                >
                  <div className="relative h-64 w-full shrink-0 overflow-hidden bg-gray-200">
                    {project.imageUrl ? (
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 font-semibold text-sm">
                        {project.title}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                    <div className="absolute top-4 left-4 bg-primary-dark/90 text-white text-xs font-semibold px-3 py-1 rounded-md backdrop-blur-xs flex items-center gap-1.5 shadow-sm">
                      <FaTag className="text-accent text-[10px]" />
                      <span>{project.categoryLabel}</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-primary-dark group-hover:text-accent transition-colors duration-200 mb-2 flex items-start justify-between min-h-[3.5rem] line-clamp-2">
                        <span>{project.title}</span>
                        <FaArrowRight className="text-xs text-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 shrink-0 ml-2 mt-1.5" />
                      </h2>
                      <p className="text-text-body text-xs md:text-sm leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs text-text-muted">
                      <div className="flex items-center gap-1.5 truncate max-w-[70%]">
                        <FaMapMarkerAlt className="text-accent shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <FaCalendarAlt className="text-accent" />
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500 font-medium">
                Belum ada proyek untuk kategori ini.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. CTA CONSULTATION */}
      <CtaSection
        title="Ingin Hasil Bangunan Seperti Proyek Di Atas?"
        description="Konsultasikan ide bangunan atau kebutuhan renovasi Anda sekarang.
            Tim teknis kami siap memberikan estimasi biaya dan denah 3D terbaik."
        buttonText="Konsultasi Gratis Sekarang"
        buttonHref="/contact"
      />
    </main>
  );
}
