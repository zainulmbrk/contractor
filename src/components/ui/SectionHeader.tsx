"use client";

import { motion } from "framer-motion";

export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface SectionHeaderProps {
  /** Element tag yang digunakan untuk heading (default: "h2") */
  as?: HeadingTag;
  /** Text badge kecil di atas judul (misal: "HOW IT WORKS") */
  badge?: string;
  /** Judul utama section (misal: "Cara Kerja Kami") */
  title: string;
  /** Deskripsi singkat di bawah judul (opsional) */
  description?: string;
  /** Posisi alignment teks: 'center' (default) atau 'left' */
  align?: "center" | "left";
  /** Tema warna: 'light' (untuk bg terang) atau 'dark' (untuk bg gelap) */
  theme?: "light" | "dark";
  /** Custom className tambahan untuk wrapper */
  className?: string;
  /** Custom className tambahan spesifik untuk text title */
  titleClassName?: string;
  /** Menonaktifkan animasi Framer Motion jika tidak diperlukan */
  animate?: boolean;
}

export default function SectionHeader({
  as: Component = "h2", // Default tag: h2
  badge,
  title,
  description,
  align = "center",
  theme = "light",
  className = "",
  titleClassName = "",
  animate = true,
}: SectionHeaderProps) {
  // Styling berdasarkan alignment
  const alignStyles =
    align === "center"
      ? "text-center max-w-4xl mx-auto"
      : "text-left max-w-2xl";

  const titleColor = theme === "dark" ? "text-white" : "text-primary-dark";
  const descColor = theme === "dark" ? "text-gray-300" : "text-text-body";
  const textSize =
    Component === "h1" ? "text-3xl md:text-5xl" : "text-2xl md:text-4xl";

  const content = (
    <div className={`${alignStyles} space-y-3 ${className}`}>
      {badge && (
        <span className="inline-block text-accent font-bold text-xs tracking-widest uppercase bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
          {badge}
        </span>
      )}

      {/* Dynamic Heading Tag */}
      <Component
        className={`${textSize} font-bold leading-snug ${titleColor} ${titleClassName}`}
      >
        {title}
      </Component>

      {description && (
        <p className={`text-sm md:text-base leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {content}
    </motion.div>
  );
}
