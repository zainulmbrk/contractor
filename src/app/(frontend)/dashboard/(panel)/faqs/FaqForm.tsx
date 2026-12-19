"use client";

import { useState, useTransition } from "react";
import Button from "@/components/ui/Button";
import { saveFaq } from "./actions";

export type FaqFormValues = {
  id: string;
  question: string;
  answer: string;
  order: number;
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

export default function FaqForm({
  faq,
  defaultOrder = 1,
}: {
  faq?: FaqFormValues;
  defaultOrder?: number;
}) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      const res = await saveFaq(fd);
      if (res?.error) {
        setError(res.error);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {faq && <input type="hidden" name="id" value={faq.id} />}

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-medium p-4">
          {error}
        </div>
      )}

      <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
        <Field label="Pertanyaan *" hint="Maksimal 200 karakter.">
          <input
            name="question"
            maxLength={200}
            defaultValue={faq?.question}
            required
            className={inputClass}
          />
        </Field>

        <Field label="Jawaban *" hint="Maksimal 1500 karakter.">
          <textarea
            name="answer"
            rows={6}
            maxLength={1500}
            defaultValue={faq?.answer}
            required
            className={inputClass}
          />
        </Field>

        <Field label="Urutan tampil" hint="Angka kecil tampil lebih dulu.">
          <input
            name="order"
            type="number"
            min={0}
            step={1}
            defaultValue={faq?.order ?? defaultOrder}
            className={`${inputClass} sm:max-w-40`}
          />
        </Field>
      </section>

      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Menyimpan..." : faq ? "Simpan Perubahan" : "Tambah FAQ"}
        </Button>
        <a href="/dashboard/faqs" className="text-sm text-text-muted hover:text-primary">
          Batal
        </a>
      </div>
    </form>
  );
}
