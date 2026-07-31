"use client";

import { useState } from "react";
import { FaMapMarkerAlt, FaClock, FaChevronDown } from "react-icons/fa";
import SectionHeader from "../ui/SectionHeader";
import ConsultationForm from "../forms/ConsultationForm";
import { contactInfoData, faqsData } from "@/lib/data/ContactData";

export default function ContactComponent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="w-full bg-slate-50 min-h-screen">
      {/* 1. HERO BANNER */}
      <section className="bg-primary-dark text-white py-16 relative overflow-hidden">
        <SectionHeader
          as="h1"
          badge="Hubungi Kami"
          title="Mari Wujudkan Hunian Impian Anda Bersama"
          description="Punya pertanyaan seputar estimasi biaya, survei lokasi, atau konsultasi desain? Tim ahli kami siap membantu Anda dari perencanaan hingga eksekusi."
          theme="dark"
        />
      </section>

      {/* 2. CONTACT INFO CARDS */}
      <section className="py-12 md:py-16 relative z-20">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfoData.map((info, idx) => {
            const Icon = info.icon;
            return (
              <a
                key={idx}
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center text-xl mb-4 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    <Icon />
                  </div>
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">
                    {info.title}
                  </h3>
                  <p className="text-base font-bold text-primary-dark group-hover:text-accent transition-colors duration-200">
                    {info.value}
                  </p>
                </div>
                <p className="text-xs text-text-body mt-3 pt-3 border-t border-gray-100">
                  {info.desc}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. FORM & MAP SECTION */}
      <section className="mb-16">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <ConsultationForm submitMode="whatsapp" waNumber="6281234567890" />
          </div>

          <div className="lg:col-span-5 space-y-6 flex flex-col">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-primary-dark mb-4 flex items-center gap-2">
                <FaMapMarkerAlt className="text-accent" />
                <span>Lokasi Kantor</span>
              </h3>
              <div className="w-full flex-1 min-h-[250px] rounded-xl overflow-hidden border border-gray-100 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126906.84077271927!2d106.60251735!3d-6.2718182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fb56b2123531%3A0x627341d3d633350!2sBSD%20City!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </div>

            <div className="bg-primary-dark text-white p-6 rounded-2xl shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-accent font-bold text-sm">
                <FaClock />
                <span>Jam Operasional Kantor</span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Tim administrasi dan teknisi lapangan siap melayani pada jam
                kerja berikut:
              </p>
              <div className="pt-2 text-xs space-y-1.5 border-t border-slate-800">
                <div className="flex justify-between">
                  <span className="text-gray-400">Senin - Jumat:</span>
                  <span className="font-semibold text-white">
                    08:00 - 17:00 WIB
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sabtu:</span>
                  <span className="font-semibold text-white">
                    08:00 - 15:00 WIB
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Minggu & Hari Libur:</span>
                  <span className="font-semibold text-accent">
                    Tutup (Janji Temu)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ ACCORDION */}
      <section className="py-12 md:py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-5">
          <SectionHeader
            badge="Pertanyaan Populer"
            title="Sering Ditanyakan (FAQ)"
            className="mb-12"
          />

          <div className="space-y-4">
            {faqsData.map((faq, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-bold text-primary-dark bg-slate-50/50 hover:bg-slate-100/80 flex items-center justify-between gap-4 cursor-pointer text-sm md:text-base"
                >
                  <span>{faq.q}</span>
                  <FaChevronDown
                    className={`text-accent shrink-0 transition-transform duration-300 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="p-5 bg-white text-text-body text-xs md:text-sm leading-relaxed border-t border-gray-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
