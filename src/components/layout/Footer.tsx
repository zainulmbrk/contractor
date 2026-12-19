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
import { getProjects, getSiteSettings } from "@/lib/cms";

const Footer = async () => {
  const [settings, projects] = await Promise.all([
    getSiteSettings(),
    getProjects(),
  ]);

  const socials = [
    { icon: FaInstagram, href: settings.socials.instagram, label: "Instagram" },
    { icon: FaFacebookF, href: settings.socials.facebook, label: "Facebook" },
    { icon: FaYoutube, href: settings.socials.youtube, label: "YouTube" },
    { icon: FaLinkedinIn, href: settings.socials.linkedin, label: "LinkedIn" },
  ].filter((s) => s.href);

  const telHref = `tel:${settings.phone.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 border-t border-slate-800 w-full">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* KOLOM 1: BRANDING & DESKRIPSI */}
          <div className="flex flex-col">
            <Link href="/" className="mb-4">
              <div className="block ">
                <Image
                  src="/assets/images/logo-text-white.svg"
                  alt={`Logo ${settings.companyName}`}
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
            {socials.length > 0 && (
              <div className="flex items-center gap-3 pt-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <social.icon className="text-sm text-white" />
                  </a>
                ))}
              </div>
            )}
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
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group relative inline-block text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-surface scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 3: PROYEK PILIHAN (DARI DATABASE) */}
          <div className="text-white">
            <h3 className="font-bold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-surface">
              Proyek Pilihan
            </h3>
            <ul className="space-y-2.5 text-sm">
              {projects.slice(0, 6).map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group relative inline-block text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    <span className="line-clamp-1">{project.title}</span>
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
                  {settings.address}
                  {settings.addressDetail ? `, ${settings.addressDetail}` : ""}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-sm shrink-0" />
                <a href={telHref} className="hover:text-gray-300">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-sm shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-gray-300"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-3 pt-2">
                <FaClock className="text-sm shrink-0 mt-1" />
                <div className="text-xs text-gray-400">
                  <p className="text-gray-300 font-semibold">
                    Jam Operasional:
                  </p>
                  {settings.hours.map((h, i) => (
                    <p key={i}>
                      {h.label}: {h.value}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-background/20 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            © {new Date().getFullYear()} PT. {settings.companyName} Construction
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
