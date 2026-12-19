"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { serviceIconOptions } from "@/lib/service-icon-options";
import { saveService } from "./actions";

export type ServiceFormValues = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  order: number;
  features: string; // satu item per baris
  imageUrl: string;
};

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-gray-300 text-sm outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/10 bg-white";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-gray-700">{label}</span>
      {children}
      {hint && <span className="text-xs text-text-muted">{hint}</span>}
    </label>
  );
}

export default function ServiceForm({
  service,
  defaultOrder = 1,
}: {
  service?: ServiceFormValues;
  defaultOrder?: number;
}) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      const res = await saveService(fd);
      if (res?.error) {
        setError(res.error);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {service && <input type="hidden" name="id" value={service.id} />}

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-medium p-4">
          {error}
        </div>
      )}

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <Field label="Judul Layanan *">
          <input name="title" defaultValue={service?.title} required className={inputClass} />
        </Field>

        <Field label="Subjudul *" hint="Teks kecil di atas judul di halaman Layanan.">
          <input name="subtitle" defaultValue={service?.subtitle} required className={inputClass} />
        </Field>

        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Ikon *">
            <select name="icon" defaultValue={service?.icon ?? "home"} className={inputClass}>
              {serviceIconOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Urutan tampil" hint="Angka kecil tampil lebih dulu.">
            <input
              name="order"
              type="number"
              min={0}
              step={1}
              defaultValue={service?.order ?? defaultOrder}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Deskripsi *">
          <textarea
            name="description"
            rows={4}
            defaultValue={service?.description}
            required
            className={inputClass}
          />
        </Field>

        <Field label="Poin Layanan" hint="Satu poin per baris.">
          <textarea name="features" rows={5} defaultValue={service?.features} className={inputClass} />
        </Field>

        <Field
          label={service ? "Ganti Foto" : "Foto *"}
          hint="JPG/PNG/WebP, maksimal 5 MB."
        >
          {service?.imageUrl && (
            <div className="relative w-48 h-32 rounded-lg overflow-hidden bg-gray-200">
              <Image src={service.imageUrl} alt="Foto saat ini" fill className="object-cover" sizes="192px" />
            </div>
          )}
          <input name="image" type="file" accept="image/*" className="text-sm" />
        </Field>
      </section>

      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Menyimpan..." : service ? "Simpan Perubahan" : "Tambah Layanan"}
        </Button>
        <a href="/dashboard/services" className="text-sm text-text-muted hover:text-primary">
          Batal
        </a>
      </div>
    </form>
  );
}
