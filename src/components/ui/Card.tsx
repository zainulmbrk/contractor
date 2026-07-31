import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

interface CardProps {
  title: string;
  subtitle?: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  badge?: string;
  href?: string;
}

export default function Card({
  title,
  subtitle,
  description,
  imageUrl,
  imageAlt,
  badge,
  href = "#",
}: CardProps) {
  return (
    <div className="w-full bg-surface border rounded-2xl overflow-hidden shadow-xs flex flex-col md:flex-row group h-full">
      {/* IMAGE */}
      <div className="relative w-full md:w-64 lg:w-96 shrink-0 h-56 md:h-auto bg-gray-100">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 384px"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6 md:p-8 flex flex-col justify-between flex-1 min-w-0">
        <div className="flex flex-col justify-center flex-1">
          <div className="flex items-center gap-2.5 mb-2.5 flex-wrap">
            {badge && (
              <span className="bg-accent/10 text-accent border border-accent/20 text-xs font-bold px-2.5 py-0.5 rounded-md">
                {badge}
              </span>
            )}
            {subtitle && (
              <span className="text-xs font-bold text-text-muted tracking-wider uppercase">
                {subtitle}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-bold text-primary-dark group-hover:text-primary transition-colors leading-snug line-clamp-2 min-h-[3.5rem] flex items-center">
            {title}
          </h3>

          {/* Description */}
          <p className="text-text-body text-sm md:text-base leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {/* FOOTER */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between min-h-[40px]">
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent transition-colors"
          >
            <span>Selengkapnya</span>
            <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
          </Link>

          {/* DOTS */}
          <div className="custom-swiper-pagination !static !w-auto flex items-center gap-1.5" />
        </div>
      </div>
    </div>
  );
}
