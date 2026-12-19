"use client";

import { useEffect, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { deleteProject } from "./actions";

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  // Tutup dengan tombol Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !pending) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, pending]);

  function close() {
    if (pending) return;
    setOpen(false);
    setError("");
  }

  function confirmDelete() {
    setError("");
    startTransition(async () => {
      const res = await deleteProject(id);
      if (res?.error) {
        setError(res.error);
        return;
      }
      setOpen(false);
      router.refresh();
    });
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="font-semibold text-red-500 hover:underline cursor-pointer"
      >
        Hapus
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-5"
            onClick={close}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`hapus-${id}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4"
            >
              <h2 id={`hapus-${id}`} className="text-lg font-bold text-primary-dark">
                Hapus proyek ini?
              </h2>
              <p className="text-sm text-text-body leading-relaxed">
                Proyek <span className="font-semibold">&ldquo;{title}&rdquo;</span> akan
                dihapus dari website dan tidak bisa dikembalikan.
              </p>

              {error && <p className="text-sm font-medium text-red-500">{error}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={close}
                  disabled={pending}
                  className="px-4 py-2 rounded-md border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={pending}
                  className="px-4 py-2 rounded-md bg-red-500 hover:bg-red-600 text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
                >
                  {pending ? "Menghapus..." : "Ya, Hapus"}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
