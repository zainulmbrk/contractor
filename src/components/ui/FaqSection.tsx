"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import type { FaqItem } from "@/lib/data/types";

export default function FaqSection({
  faqs,
  className = "bg-white",
}: {
  faqs: FaqItem[];
  className?: string;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (faqs.length === 0) return null;

  return (
    <section className={`py-12 md:py-20 border-t border-gray-100 ${className}`}>
      <div className="max-w-4xl mx-auto px-5">
        <SectionHeader
          badge="Pertanyaan Populer"
          title="Sering Ditanyakan (FAQ)"
          className="mb-12"
        />

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-200 bg-white"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                aria-expanded={openFaq === idx}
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
  );
}
