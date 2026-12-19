"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { saveProject } from "./actions";

export type ProjectFormValues = {
  id: string;
  title: string;
  slug: string;
  category: string;
  location: string;
  year: string;
  duration: string;
  landArea: string;
  buildingArea: string;
  description: string;
  challenge: string;
  solution: string;
  features: string; // satu item per baris
  imageUrl: string;
  gallery: { index: number; url: string }[];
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

export default function ProjectForm({ project }: { project?: ProjectFormValues }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      const res = await saveProject(fd);
      if (res?.error) {
        setError(res.error);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {project && <input type="hidden" name="id" value={project.id} />}

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-medium p-4">
          {error}
        </div>
      )}

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <h2 className="font-bold text-primary-dark">Informasi Utama</h2>

        <Field label="Judul Proyek *">
          <input name="title" defaultValue={project?.title} required className={inputClass} />
        </Field>

        <Field
          label="Slug (untuk URL)"
          hint="Kosongkan agar dibuat otomatis dari judul. Mengubah slug akan mengubah alamat halaman proyek."
        >
          <input name="slug" defaultValue={project?.slug} className={inputClass} />
        </Field>

        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Kategori *">
            <select name="category" defaultValue={project?.category ?? ""} required className={inputClass}>
              <option value="">-- Pilih Kategori --</option>
              <option value="rumah-tinggal">Rumah Tinggal</option>
              <option value="renovasi">Renovasi</option>
              <option value="interior">Interior Custom</option>
              <option value="komersial">Komersial</option>
            </select>
          </Field>
          <Field label="Lokasi *">
            <input name="location" defaultValue={project?.location} required className={inputClass} />
          </Field>
          <Field label="Tahun *">
            <input name="year" defaultValue={project?.year} required className={inputClass} />
          </Field>
          <Field label="Durasi" hint="Contoh: 6 Bulan">
            <input name="duration" defaultValue={project?.duration} className={inputClass} />
          </Field>
          <Field label="Luas Tanah" hint="Contoh: 150 m²">
            <input name="landArea" defaultValue={project?.landArea} className={inputClass} />
          </Field>
          <Field label="Luas Bangunan" hint="Contoh: 220 m²">
            <input name="buildingArea" defaultValue={project?.buildingArea} className={inputClass} />
          </Field>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <h2 className="font-bold text-primary-dark">Foto</h2>

        <Field
          label={project ? "Ganti Foto Utama" : "Foto Utama *"}
          hint="JPG/PNG/WebP, maksimal 5 MB."
        >
          {project?.imageUrl && (
            <div className="relative w-48 h-32 rounded-lg overflow-hidden bg-gray-200">
              <Image src={project.imageUrl} alt="Foto utama saat ini" fill className="object-cover" sizes="192px" />
            </div>
          )}
          <input name="image" type="file" accept="image/*" className="text-sm" />
        </Field>

        {project && project.gallery.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-gray-700">Galeri Saat Ini</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.gallery.map((g) => (
                <label key={g.index} className="space-y-1 text-xs text-text-muted">
                  <div className="relative h-24 rounded-lg overflow-hidden bg-gray-200">
                    <Image src={g.url} alt="" fill className="object-cover" sizes="160px" />
                  </div>
                  <span className="flex items-center gap-1.5">
                    <input type="checkbox" name="removeGallery" value={g.index} />
                    Hapus foto ini
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        <Field label="Tambah Foto Galeri" hint="Boleh pilih beberapa foto sekaligus. Maksimal 12 foto di galeri.">
          <input name="galleryNew" type="file" accept="image/*" multiple className="text-sm" />
        </Field>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <h2 className="font-bold text-primary-dark">Deskripsi</h2>

        <Field label="Deskripsi *">
          <textarea name="description" rows={4} defaultValue={project?.description} required className={inputClass} />
        </Field>
        <Field label="Tantangan Proyek">
          <textarea name="challenge" rows={3} defaultValue={project?.challenge} className={inputClass} />
        </Field>
        <Field label="Solusi Teknikal">
          <textarea name="solution" rows={3} defaultValue={project?.solution} className={inputClass} />
        </Field>
        <Field label="Cakupan Pekerjaan" hint="Satu item per baris.">
          <textarea name="features" rows={5} defaultValue={project?.features} className={inputClass} />
        </Field>
      </section>

      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Menyimpan..." : project ? "Simpan Perubahan" : "Tambah Proyek"}
        </Button>
        <a href="/dashboard/projects" className="text-sm text-text-muted hover:text-primary">
          Batal
        </a>
      </div>
    </form>
  );
}
