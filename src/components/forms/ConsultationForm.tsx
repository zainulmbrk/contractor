"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  consultationSchema,
  type ConsultationFormValues,
} from "@/lib/validation/consultation";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";
import Button from "../ui/Button";

const serviceOptions = [
  { value: "bangun-baru", label: "Konstruksi Rumah Baru" },
  { value: "renovasi", label: "Renovasi / Perbaikan" },
  { value: "desain-rab", label: "Desain 3D & Perhitungan RAB" },
  { value: "komersial", label: "Bangunan Komersial (Ruko/Kafe/Kantor)" },
];

interface ConsultationFormProps {
  submitMode?: "whatsapp" | "api";
  waNumber?: string;
  onSuccess?: (data: ConsultationFormValues) => void;
  className?: string;
}

function FormContent({
  submitMode = "whatsapp",
  waNumber = "081212929511",
  onSuccess,
  className = "",
}: ConsultationFormProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      serviceType: "",
      budget: "",
      message: "",
    },
  });

  // Efek Otomatis Mengisi Form dari Query URL ?service=
  useEffect(() => {
    if (!serviceParam) return;

    const paramLower = serviceParam.toLowerCase();
    let matchedValue = "";

    if (paramLower.includes("rumah") || paramLower.includes("konstruksi")) {
      matchedValue = "bangun-baru";
    } else if (
      paramLower.includes("renovasi") ||
      paramLower.includes("perbaikan")
    ) {
      matchedValue = "renovasi";
    } else if (paramLower.includes("rab") || paramLower.includes("desain")) {
      matchedValue = "desain-rab";
    } else if (
      paramLower.includes("komersial") ||
      paramLower.includes("ruko")
    ) {
      matchedValue = "komersial";
    }

    if (matchedValue) {
      setValue("serviceType", matchedValue, { shouldValidate: true });
    }

    setValue(
      "message",
      `Halo, saya ingin berkonsultasi mengenai layanan: ${serviceParam}.`,
      { shouldValidate: true },
    );
  }, [serviceParam, setValue]);

  const onSubmit = async (data: ConsultationFormValues) => {
    const selectedServiceLabel =
      serviceOptions.find((opt) => opt.value === data.serviceType)?.label ||
      data.serviceType;

    if (submitMode === "whatsapp") {
      const messageText =
        `*Konsultasi Baru - Karya Abadi Bangunan*\n\n` +
        `*Nama:* ${data.fullName}\n` +
        `*No. HP/WA:* ${data.phone}\n` +
        `*Email:* ${data.email}\n` +
        `*Jenis Layanan:* ${selectedServiceLabel}\n` +
        `*Estimasi Budget:* ${data.budget || "-"}\n\n` +
        `*Detail Proyek:*\n${data.message}`;

      const encodedMessage = encodeURIComponent(messageText);
      window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, "_blank");
    } else {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    if (onSuccess) onSuccess(data);
    setIsSuccess(true);
    reset();
  };

  return (
    <div
      className={`bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-10 relative overflow-hidden ${className}`}
    >
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center text-center py-10 space-y-4"
          >
            <FaCheckCircle className="text-emerald-500 text-5xl animate-bounce" />
            <h3 className="text-2xl font-bold text-primary-dark">
              Pesan Berhasil Terkirim!
            </h3>
            <p className="text-gray-600 max-w-md text-sm md:text-base">
              Terima kasih telah menghubungi kami. Tim teknis Karya Abadi
              Bangunan akan segera merespons pesan Anda.
            </p>
            <Button
              variant="primary"
              size="md"
              className="mt-4"
              onClick={() => setIsSuccess(false)}
            >
              Kirim Pesan Lain
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="consultation-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("fullName")}
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  className={`w-full px-4 py-3 rounded-lg border text-sm transition-all outline-none ${
                    errors.fullName
                      ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200"
                      : "border-gray-300 focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10"
                  }`}
                />
                {errors.fullName && (
                  <span className="text-xs text-red-500 font-medium">
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Nomor WhatsApp / HP <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="Contoh: 08123456789"
                  className={`w-full px-4 py-3 rounded-lg border text-sm transition-all outline-none ${
                    errors.phone
                      ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200"
                      : "border-gray-300 focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10"
                  }`}
                />
                {errors.phone && (
                  <span className="text-xs text-red-500 font-medium">
                    {errors.phone.message}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="nama@email.com"
                  className={`w-full px-4 py-3 rounded-lg border text-sm transition-all outline-none ${
                    errors.email
                      ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200"
                      : "border-gray-300 focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10"
                  }`}
                />
                {errors.email && (
                  <span className="text-xs text-red-500 font-medium">
                    {errors.email.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                  Jenis Layanan <span className="text-red-500">*</span>
                </label>
                <select
                  {...register("serviceType")}
                  className={`w-full px-4 py-3 rounded-lg border text-sm transition-all outline-none bg-white ${
                    errors.serviceType
                      ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200"
                      : "border-gray-300 focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10"
                  }`}
                >
                  <option value="">-- Pilih Jenis Layanan --</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.serviceType && (
                  <span className="text-xs text-red-500 font-medium">
                    {errors.serviceType.message}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Estimasi Anggaran / Budget (Opsional)
              </label>
              <select
                {...register("budget")}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10 transition-all outline-none bg-white"
              >
                <option value="">-- Pilih Kisaran Budget --</option>
                <option value="<100jt">&lt; Rp 100 Juta</option>
                <option value="100jt-300jt">Rp 100 Juta - Rp 300 Juta</option>
                <option value="300jt-500jt">Rp 300 Juta - Rp 500 Juta</option>
                <option value=">500jt">&gt; Rp 500 Juta</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Detail Proyek & Lokasi Bangunan{" "}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("message")}
                rows={4}
                placeholder="Jelaskan secara singkat rencana proyek Anda..."
                className={`w-full px-4 py-3 rounded-lg border text-sm transition-all outline-none ${
                  errors.message
                    ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-200"
                    : "border-gray-300 focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10"
                }`}
              />
              {errors.message && (
                <span className="text-xs text-red-500 font-medium">
                  {errors.message.message}
                </span>
              )}
            </div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center gap-2 py-4 text-base font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin text-lg" />
                    <span>Mengirimkan Pesan...</span>
                  </>
                ) : (
                  "Kirim Permintaan Konsultasi"
                )}
              </Button>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

// Dibungkus Suspense agar Next.js App Router tidak merender error useSearchParams
export default function ConsultationForm(props: ConsultationFormProps) {
  return (
    <Suspense
      fallback={
        <div className="p-8 bg-white rounded-2xl border text-center text-sm">
          Memuat Formulir...
        </div>
      }
    >
      <FormContent {...props} />
    </Suspense>
  );
}
