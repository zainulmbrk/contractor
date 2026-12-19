"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import Button from "@/components/ui/Button";
import type { SiteSettings } from "@/lib/cms";
import { updateSiteSettings } from "./actions";

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-gray-300 text-sm outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10";

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-gray-700">{label}</span>
      {children}
      {hint && !error && (
        <span className="text-xs text-text-muted">{hint}</span>
      )}
      {error && (
        <span className="text-xs text-red-500 font-medium">{error}</span>
      )}
    </label>
  );
}

export default function SettingsForm({ defaults }: { defaults: SiteSettings }) {
  const [status, setStatus] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SiteSettings>({ defaultValues: defaults });

  const { fields, append, remove } = useFieldArray({ control, name: "hours" });

  const onSubmit = async (values: SiteSettings) => {
    setStatus(null);
    const res = await updateSiteSettings(values);
    setStatus(
      res.ok
        ? { type: "ok", text: "Tersimpan. Website sudah diperbarui." }
        : { type: "error", text: res.error },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <h2 className="font-bold text-primary-dark">Kontak & Alamat</h2>

        <Field label="Nama Perusahaan" error={errors.companyName?.message}>
          <input
            className={inputClass}
            {...register("companyName", { required: "Wajib diisi" })}
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-5">
          <Field
            label="Nomor WhatsApp"
            hint="Untuk semua tombol WhatsApp. Contoh: 6281234567890 (08... otomatis jadi 62...)"
            error={errors.whatsapp?.message}
          >
            <input
              className={inputClass}
              {...register("whatsapp", {
                required: "Wajib diisi",
                pattern: {
                  value: /^[0-9+\s-]{9,20}$/,
                  message: "Hanya angka, minimal 9 digit",
                },
              })}
            />
          </Field>

          <Field
            label="Nomor Telepon (tampilan)"
            hint="Contoh: +62 812-3456-7890"
            error={errors.phone?.message}
          >
            <input
              className={inputClass}
              {...register("phone", { required: "Wajib diisi" })}
            />
          </Field>
        </div>

        <Field label="Email" error={errors.email?.message}>
          <input
            type="email"
            className={inputClass}
            {...register("email", { required: "Wajib diisi" })}
          />
        </Field>

        <Field label="Alamat" error={errors.address?.message}>
          <input
            className={inputClass}
            {...register("address", { required: "Wajib diisi" })}
          />
        </Field>

        <Field
          label="Kota / Provinsi / Kode Pos"
          hint="Contoh: Tangerang Selatan, Banten 15331"
        >
          <input className={inputClass} {...register("addressDetail")} />
        </Field>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-bold text-primary-dark">Jam Operasional</h2>

        {fields.map((field, i) => (
          <div
            key={field.id}
            className="grid grid-cols-[1fr_1fr_auto] gap-3 items-center"
          >
            <input
              placeholder="Hari, mis. Senin - Jumat"
              className={inputClass}
              {...register(`hours.${i}.label` as const)}
            />
            <input
              placeholder="Jam, mis. 08.00 - 17.00 WIB"
              className={inputClass}
              {...register(`hours.${i}.value` as const)}
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="text-xs text-red-500 font-semibold hover:underline cursor-pointer"
            >
              Hapus
            </button>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ label: "", value: "" })}
        >
          + Tambah baris
        </Button>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <h2 className="font-bold text-primary-dark">Sosial Media</h2>
        <p className="text-xs text-text-muted -mt-3">
          Isi URL lengkap (https://...). Ikon yang kosong tidak ditampilkan di
          footer.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Instagram">
            <input className={inputClass} {...register("socials.instagram")} />
          </Field>
          <Field label="Facebook">
            <input className={inputClass} {...register("socials.facebook")} />
          </Field>
          <Field label="YouTube">
            <input className={inputClass} {...register("socials.youtube")} />
          </Field>
          <Field label="LinkedIn">
            <input className={inputClass} {...register("socials.linkedin")} />
          </Field>
        </div>
      </section>

      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
        </Button>
        {status && (
          <p
            className={`text-sm font-medium ${
              status.type === "ok" ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}
