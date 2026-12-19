"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "../ui/Button";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Tentang", href: "/about" },
    { name: "Layanan", href: "/service" },
    { name: "Portofolio", href: "/portfolio" },
    { name: "Kontak", href: "/contact" },
  ];

  return (
    <nav className="bg-surface w-full sticky top-0 z-100 border-b border-gray-100 shadow-xs">
      {/* Header Bar Utama */}
      <div className="max-w-7xl mx-auto px-5 py-3.5 md:py-4 flex items-center justify-between relative z-10">
        {/* Brand / Logo */}
        <Link href="/" className="flex items-center">
          {/* Logo Mobile */}
          <div className="block sm:hidden">
            <Image
              src="/assets/images/logo.svg"
              alt="Logo Karya Abadi Bangunan"
              width={40}
              height={40}
              className="w-auto h-9"
              priority
            />
          </div>

          {/* Logo Desktop */}
          <div className="hidden sm:block">
            <Image
              src="/assets/images/logo-text.svg"
              alt="Logo Karya Abadi Bangunan"
              width={160}
              height={40}
              className="w-auto h-10"
              priority
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6 lg:space-x-8 uppercase">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative inline-block text-sm font-semibold tracking-wide py-1 transition-colors duration-300 ${
                  isActive
                    ? "text-primary font-bold"
                    : "text-text-main hover:text-primary"
                }`}
              >
                <span>{link.name}</span>

                {/* UNDERLINE SLIDE-IN ANIMATION */}
                <span
                  className={`absolute bottom-0 left-0 w-full h-[2px] bg-primary origin-left transition-transform duration-300 ease-out ${
                    isActive
                      ? "scale-x-100" // Jika halaman aktif, garis langsung penuh
                      : "scale-x-0 group-hover:scale-x-100" // Jika di-hover, animasi slide-in dari kiri
                  }`}
                />
              </Link>
            );
          })}

          <Link href="/contact">
            <Button variant="primary">Hubungi Kami</Button>
          </Link>
        </div>

        {/* Hamburger / Close Button (Mobile) */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="text-gray-900 hover:text-primary focus:outline-none p-1 transition-transform duration-200 active:scale-95 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              {isOpen ? (
                // Icon 'X' (Close)
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18.3 5.71a1 1 0 00-1.42 0L12 10.59 7.12 5.7a1 1 0 00-1.41 1.42L10.59 12l-4.88 4.88a1 1 0 101.41 1.42L12 13.41l4.88 4.89a1 1 0 001.42-1.42L13.41 12l4.89-4.88a1 1 0 000-1.41z"
                />
              ) : (
                // Icon 'Hamburger' (Lines)
                <path
                  fillRule="evenodd"
                  d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown dengan Animasi Smooth Expand & Slide-In Link */}
      <div
        className={`lg:hidden grid transition-all duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 mt-0"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-white border-t border-gray-100 px-6 py-6 space-y-4 shadow-xl">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`group relative flex items-center justify-between text-sm font-bold tracking-wider uppercase py-2 transition-colors duration-200 ${
                    isActive
                      ? "text-primary"
                      : "text-gray-900 hover:text-primary"
                  }`}
                >
                  <span>{link.name}</span>

                  {/* AKSERBAR / INDIKATOR SLIDE MOBILE */}
                  <span
                    className={`h-0.5 bg-primary origin-left transition-transform duration-300 ${
                      isActive
                        ? "w-6 scale-x-100"
                        : "w-6 scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block"
              >
                <Button variant="primary" className="w-full justify-center">
                  Hubungi Kami
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
