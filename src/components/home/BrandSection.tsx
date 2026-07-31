"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { brandData } from "@/lib/data/HomeData";

const BrandSection = () => {
  return (
    <section className="bg-background py-12 border-y border-gray-200/50 w-full">
      <div className="max-w-7xl mx-auto px-5">
        <p className="text-center text-xs md:text-sm font-semibold text-gray-400 tracking-wider uppercase mb-8">
          Didukung oleh Penyedia Material & Partner Terpercaya
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center">
          {brandData.map((brand, idx) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="w-full flex items-center justify-center p-3 filter grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer group"
            >
              {brand.logoUrl ? (
                <div className="relative w-32 h-12">
                  <Image
                    src={brand.logoUrl}
                    alt={brand.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 50vw, 16vw"
                  />
                </div>
              ) : (
                <span className="text-gray-400 font-bold text-sm group-hover:text-primary transition-colors">
                  {brand.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
