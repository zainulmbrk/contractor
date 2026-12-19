"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { saveTestimonial } from "./actions";

export type TestimonialFormValues = {
  id: string;
  name: string;
  role: string;
  project: string;
  location: string;
  rating: number;
  comment: string;
  avatarUrl: string;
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

export default function TestimonialForm({
  testimonial,
}: {
  testimonial?: TestimonialFormValues;
}) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      const res = await saveTestimonial(fd);
      if (res?.error) {
        setError(res.error);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {testimonial && <input type="hidden" name="id" value={testimonial.id} />}

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-medium p-4">
          {error}
        </div>
      )}

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Nama Klien *">
            <input name="name" defaultValue={testimonial?.name} required className={inputClass} />
          </Field>
          <Field label="Peran *" hint="Contoh: Pemilik Rumah, Business Owner">
            <input name="role" defaultValue={testimonial?.role} required className={inputClass} />
          </Field>
          <Field label="Proyek *" hint="Contoh: Renovasi Dapur & Interior Modern">
            <input name="project" defaultValue={testimonial?.project} required className={inputClass} />
          </Field>
          <Field label="Lokasi *">
            <input name="location" defaultValue={testimonial?.location} required className={inputClass} />
          </Field>
          <Field label="Rating *">
            <select name="rating" defaultValue={testimonial?.rating ?? 5} className={inputClass}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {"★".repeat(n)} ({n})
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Komentar *" hint="Maksimal 600 karakter.">
          <textarea
            name="comment"
            rows={5}
            maxLength={600}
            defaultValue={testimonial?.comment}
            required
            className={inputClass}
          />
        </Field>

        <Field
          label={testimonial?.avatarUrl ? "Ganti Foto Klien" : "Foto Klien (opsional)"}
          hint="Kalau kosong, yang tampil adalah huruf awal nama. Maksimal 5 MB."
        >
          {testimonial?.avatarUrl && (
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                <Image src={testimonial.avatarUrl} alt="" fill className="object-cover" sizes="64px" />
              </div>
              <span className="flex items-center gap-1.5 text-xs text-text-muted">
                <input type="checkbox" name="removeAvatar" />
                Hapus foto ini
              </span>
            </div>
          )}
          <input name="avatar" type="file" accept="image/*" className="text-sm" />
        </Field>
      </section>

      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Menyimpan..." : testimonial ? "Simpan Perubahan" : "Tambah Testimoni"}
        </Button>
        <a href="/dashboard/testimonials" className="text-sm text-text-muted hover:text-primary">
          Batal
        </a>
      </div>
    </form>
  );
}
