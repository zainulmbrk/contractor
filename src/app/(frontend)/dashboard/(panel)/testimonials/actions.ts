"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type Result = { error: string } | void;

const COLLECTION = "testimonials" as never;
const MAX_SIZE = 5 * 1024 * 1024;

async function requireUser() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  return { payload, user };
}

export async function saveTestimonial(formData: FormData): Promise<Result> {
  const { payload, user } = await requireUser();
  if (!user) return { error: "Sesi berakhir, silakan login ulang." };

  const id = String(formData.get("id") ?? "");
  const s = (k: string) => String(formData.get(k) ?? "").trim();

  const name = s("name");
  const role = s("role");
  const project = s("project");
  const location = s("location");
  const comment = s("comment");
  const rating = Number(s("rating"));

  if (!name || !role || !project || !location || !comment)
    return { error: "Semua kolom bertanda * wajib diisi." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    return { error: "Rating harus antara 1 sampai 5." };
  if (comment.length > 600) return { error: "Komentar maksimal 600 karakter." };

  const avatarRaw = formData.get("avatar");
  const avatar = avatarRaw instanceof File && avatarRaw.size > 0 ? avatarRaw : null;
  if (avatar) {
    if (!avatar.type.startsWith("image/")) return { error: "Foto klien harus berupa gambar." };
    if (avatar.size > MAX_SIZE) return { error: "Foto klien lebih dari 5 MB." };
  }
  const removeAvatar = formData.get("removeAvatar") === "on";

  try {
    let avatarId: string | null | undefined;
    if (avatar) {
      const media = await payload.create({
        collection: "media",
        data: { alt: name },
        file: {
          data: Buffer.from(await avatar.arrayBuffer()),
          mimetype: avatar.type,
          name: avatar.name,
          size: avatar.size,
        },
        user: user as never,
        overrideAccess: false,
      });
      avatarId = String(media.id);
    } else if (removeAvatar) {
      avatarId = null;
    }

    const data = {
      name,
      role,
      project,
      location,
      rating,
      comment,
      ...(avatarId !== undefined ? { avatar: avatarId } : {}),
    };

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
  redirect("/dashboard/testimonials");
}

export async function deleteTestimonial(id: string): Promise<Result> {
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
    return { error: "Gagal menghapus testimoni." };
  }
  revalidatePath("/", "layout");
}
