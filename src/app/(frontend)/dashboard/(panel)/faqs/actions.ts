"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type Result = { error: string } | void;

const COLLECTION = "faqs" as never;

async function requireUser() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  return { payload, user };
}

export async function saveFaq(formData: FormData): Promise<Result> {
  const { payload, user } = await requireUser();
  if (!user) return { error: "Sesi berakhir, silakan login ulang." };

  const id = String(formData.get("id") ?? "");
  const s = (k: string) => String(formData.get(k) ?? "").trim();

  const question = s("question");
  const answer = s("answer");
  const order = Number(s("order") || 0);

  if (!question || !answer) return { error: "Pertanyaan dan jawaban wajib diisi." };
  if (question.length > 200) return { error: "Pertanyaan maksimal 200 karakter." };
  if (answer.length > 1500) return { error: "Jawaban maksimal 1500 karakter." };
  if (!Number.isInteger(order) || order < 0)
    return { error: "Urutan harus berupa angka bulat 0 atau lebih." };

  try {
    const data = { question, answer, order };
    if (id) {
      await payload.update({
        collection: COLLECTION,
        id,
        data: data as never,
        user: user as never,
        overrideAccess: false,
      });
    } else {
      await payload.create({
        collection: COLLECTION,
        data: data as never,
        user: user as never,
        overrideAccess: false,
      });
    }
  } catch (e) {
    console.error(e);
    return { error: "Gagal menyimpan. Periksa isian lalu coba lagi." };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard/faqs");
}

export async function deleteFaq(id: string): Promise<Result> {
  const { payload, user } = await requireUser();
  if (!user) return { error: "Sesi berakhir, silakan login ulang." };

  try {
    await payload.delete({
      collection: COLLECTION,
      id,
      user: user as never,
      overrideAccess: false,
    });
  } catch (e) {
    console.error(e);
    return { error: "Gagal menghapus FAQ." };
  }
  revalidatePath("/", "layout");
}
