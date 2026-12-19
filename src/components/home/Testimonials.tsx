import Image from "next/image";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import SectionHeader from "../ui/SectionHeader";
import { getTestimonials } from "@/lib/cms";

const Testimonials = async () => {
  const testimonialsData = await getTestimonials();
  if (testimonialsData.length === 0) return null;

  return (
    <section className="bg-primary-dark py-16 w-full">
      <div className="max-w-7xl mx-auto px-5 w-full">
        {/* HEADER SECTION */}

        <SectionHeader
          badge="What people say"
          title="Apa Kata Mereka tentang Kami?"
          description="Kepercayaan klien adalah kebanggaan kami. Berikut adalah ulasan
            jujur dari pemilik rumah dan bisnis yang telah menggunakan jasa
            kami."
          theme="dark"
          className="mb-12 md:mb-16"
        />

        {/* GRID TESTIMONIAL CARDS (3 KOLOM) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <FaQuoteLeft className="text-gray-100 text-4xl absolute top-6 right-6 group-hover:text-accent/10 transition-colors duration-300" />

              <div>
                {/* RATING STARS */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <FaStar key={idx} className="text-sm" />
                  ))}
                </div>

                {/* COMMENTS */}
                <p className="text-text-body text-sm md:text-base leading-relaxed italic mb-6 relative z-10">
                  "{item.comment}"
                </p>
              </div>

              {/* FOOTER: DETAIL */}
              <div className="pt-4 border-t border-gray-100 flex items-center gap-4">
                {/* AVATAR */}
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-gray-200 border border-gray-200">
                  {item.avatar ? (
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary text-white font-bold text-sm">
                      {item.name.charAt(0)}
                    </div>
                  )}
                </div>

                {/* INFO */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-primary-dark text-base truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-text-muted truncate">
                    {item.role} • {item.location}
                  </p>
                  <p className="text-xs font-semibold text-accent mt-0.5 truncate">
                    {item.project}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
