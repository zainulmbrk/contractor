import Link from "next/link";
import Button from "./Button";

interface CtaSectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  buttonVariant?: "primary" | "secondary" | "outline";
  className?: string;
}

export default function CtaSection({
  title = "Butuh Penawaran RAB & Desain Gratis?",
  description = "Sampaikan kebutuhan proyek Anda sekarang dan dapatkan estimasi biaya transparan dari tim Karya Abadi Bangunan.",
  buttonText = "Hubungi Kami Sekarang",
  buttonHref = "/kontak",
  buttonVariant = "primary",
  className = "",
}: CtaSectionProps) {
  return (
    <section
      className={`bg-background py-16 border-t border-gray-100 ${className}`}
    >
      <div className="max-w-4xl mx-auto px-5 text-center space-y-6">
        <h2 className="text-2xl md:text-4xl font-bold text-primary-dark">
          {title}
        </h2>
        <p className="text-text-body text-sm md:text-base leading-relaxed">
          {description}
        </p>
        <div className="pt-2 flex justify-center">
          <Link href={buttonHref}>
            <Button variant={buttonVariant}>{buttonText}</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
