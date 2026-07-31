"use client";

import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { detailedServicesData } from "@/lib/data/ServicesData";

const OurService = () => {
  return (
    // Outer section: mepet 100% layar
    <section className="w-full bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-5 w-full">
        {/* Headline */}
        <SectionHeader
          badge="Our Service"
          title="Layanan Kami"
          description="Kami menyediakan layanan konstruksi profesional untuk membangun rumah impian Anda, renovasi, dan perhitungan RAB yang transparan."
          className="mb-12 md:mb-16"
        />

        {/* Grid 3 Kolom */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full items-stretch">
          {detailedServicesData.map((service, idx) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-primary-dark text-white rounded-2xl p-8 flex flex-col justify-between shadow-lg border border-slate-800"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="text-4xl text-accent mb-6">
                    <Icon />
                  </div>
                  <h4 className="font-bold text-xl mb-3">{service.title}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurService;
