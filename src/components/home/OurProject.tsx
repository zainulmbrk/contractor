"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import SectionHeader from "../ui/SectionHeader";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import type { PortfolioProjectDetail } from "@/lib/data/types";
import Card from "../ui/Card";

const OurProject = ({ projects }: { projects: PortfolioProjectDetail[] }) => {
  return (
    <section className="bg-primary-dark w-full py-16">
      <div className="max-w-4xl mx-auto px-5 flex flex-col items-center">
        <SectionHeader
          badge="Our Project"
          title="Proyek Kami"
          description="Kami telah menyelesaikan berbagai proyek konstruksi, mulai dari rumah tinggal hingga bangunan komersial. Berikut adalah beberapa proyek yang telah kami kerjakan."
          className="mb-12 md:mb-16"
          theme="dark"
        />

        {/* SWIPER CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full relative project-swiper-container"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            className="w-full"
          >
            {projects.map((item) => (
              <SwiperSlide key={item.id}>
                <Card
                  title={item.title}
                  description={item.description}
                  imageUrl={item.imageUrl}
                  badge={item.categoryLabel}
                  href={`/portfolio/${item.slug}`}
                  imageAlt={item.title}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default OurProject;
