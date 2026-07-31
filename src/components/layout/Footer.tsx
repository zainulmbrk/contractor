import Link from "next/link";
import Image from "next/image";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 border-t border-slate-800 w-full">
      <div className="max-w-7xl mx-auto px-5">
        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* KOLOM 1: BRANDING & DESKRIPSI */}
          <div className="flex flex-col">
            <Link href="/" className="mb-4">
              <div className="block ">
                <Image
                  src="/assets/images/logo-text-white.svg"
                  alt="Logo Karya Abadi Bangunan"
                  width={40}
                  height={40}
                  className="w-auto h-9"
                  priority
                />
              </div>
            </Link>
            <p className="text-text-muted leading-relaxed">
              Mitra terpercaya untuk jasa konstruksi, pembangunan rumah baru,
              renovasi total, hingga desain interior profesional dengan standar
              mutu tinggi.
            </p>
            {/* SOSIAL MEDIA */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: FaInstagram, href: "#" },
                { icon: FaFacebookF, href: "#" },
                { icon: FaYoutube, href: "#" },
                { icon: FaLinkedinIn, href: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-all duration-300"
                >
                  <social.icon className="text-sm text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* KOLOM 2: NAVIGASI CEPAT */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-surface">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Beranda", href: "/" },
                { label: "Tentang Kami", href: "/about" },
                { label: "Layanan", href: "/service" },
                { label: "Portofolio", href: "/portfolio" },
                { label: "Kontak", href: "/contact" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="group relative inline-block text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    <span>{link.label}</span>
                    {/* UNDERLINE SLIDE IN ANIMATION */}
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-surface scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 3: PROYEK PILIHAN (MENGARAH LANGSUNG KE DETAIL SLUG) */}
          <div className="text-white">
            <h3 className="font-bold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-surface">
              Proyek Pilihan
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                {
                  label: "Modern Minimalist House",
                  slug: "modern-minimalist-house",
                },
                {
                  label: "Renovasi Fasad & Ruko",
                  slug: "renovasi-fasad-interior-ruko",
                },
                {
                  label: "Luxury Kitchen & Living",
                  slug: "luxury-kitchen-living-area",
                },
                {
                  label: "Villa Tropis 2 Lantai",
                  slug: "villa-tropis-2-lantai",
                },
                {
                  label: "Cafe & Coffee Shop",
                  slug: "cafe-coffee-shop-modern",
                },
                {
                  label: "Renovasi & Peninggian Lantai",
                  slug: "renovasi-total-peninggian-lantai",
                },
              ].map((project, idx) => (
                <li key={idx}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group relative inline-block text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    <span className="line-clamp-1">{project.label}</span>
                    {/* UNDERLINE SLIDE IN ANIMATION */}
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-surface scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 4: KONTAK & JAM OPERASIONAL */}
          <div>
            <h3 className="font-bold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-surface">
              Hubungi Kami
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-base shrink-0 mt-1" />
                <span>
                  Jl. Boulevard Barat No. 88, BSD City, Tangerang Selatan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-sm shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-sm shrink-0" />
                <span>karyaabadibangunan@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 pt-2">
                <FaClock className="text-sm shrink-0 mt-1" />
                <div className="text-xs text-gray-400">
                  <p className="text-gray-300 font-semibold">
                    Jam Operasional:
                  </p>
                  <p>Senin - Sabtu: 08.00 - 17.00 WIB</p>
                  <p>Minggu: Libur (Respon WA Tetap Buka)</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR: COPYRIGHT & LEGAL */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            © {new Date().getFullYear()} PT. Karya Abadi Bangunan Construction
            Group. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="group relative inline-block hover:text-gray-300 transition-colors duration-300"
            >
              <span>Kebijakan Privasi</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-400 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
            <Link
              href="#"
              className="group relative inline-block hover:text-gray-300 transition-colors duration-300"
            >
              <span>Syarat & Ketentuan</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-400 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
