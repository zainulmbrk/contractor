"use server";

import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { serviceIconOptions } from "@/lib/service-icon-options";

type Result = { error: string } | void;

const COLLECTION = "services" as never;
const MAX_SIZE = 5 * 1024 * 1024;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

async function uniqueSlug(payload: Payload, base: string) {
  const root = base || "layanan";
  let slug = root;
  let n = 2;
  while (
    (
      await payload.find({
        collection: COLLECTION,
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
      })
    ).totalDocs > 0
  ) {
    slug = `${root}-${n++}`;
  }
  return slug;
}

async function requireUser() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  return { payload, user };
}

export async function saveService(formData: FormData): Promise<Result> {
  const { payload, user } = await requireUser();
  if (!user) return { error: "Sesi berakhir, silakan login ulang." };

  const id = String(formData.get("id") ?? "");
  const s = (k: string) => String(formData.get(k) ?? "").trim();

  const title = s("title");
  const subtitle = s("subtitle");
  const description = s("description");
  const icon = s("icon");
  const order = Number(s("order") || 0);

  if (!title || !subtitle || !description)
    return { error: "Judul, subjudul, dan deskripsi wajib diisi." };
  if (!serviceIconOptions.some((o) => o.value === icon))
    return { error: "Pilih ikon layanan." };
  if (!Number.isInteger(order) || order < 0)
    return { error: "Urutan harus berupa angka bulat 0 atau lebih." };

  const imageRaw = formData.get("image");
  const image = imageRaw instanceof File && imageRaw.size > 0 ? imageRaw : null;
  if (!id && !image) return { error: "Foto layanan wajib diunggah." };
  if (image) {
    if (!image.type.startsWith("image/")) return { error: "File harus berupa gambar." };
    if (image.size > MAX_SIZE) return { error: "Foto lebih dari 5 MB." };
  }

  try {
    let imageId: string | undefined;
    if (image) {
      const media = await payload.create({
        collection: "media",
        data: { alt: title },
        file: {
          data: Buffer.from(await image.arrayBuffer()),
          mimetype: image.type,
          name: image.name,
          size: image.size,
        },
        user: user as never,
        overrideAccess: false,
      });
      imageId = String(media.id);
    }

    const data = {
      title,
      subtitle,
      description,
      icon,
      order,
      features: s("features")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((text) => ({ text })),
      ...(imageId ? { image: imageId } : {}),
    };

    if (id) {
      // slug tidak diubah saat edit, supaya link anchor tetap berlaku
      await payload.update({
        collection: COLLECTION,
        id,
        data: data as never,
        user: user as never,
        overrideAccess: false,
      });
    } else {
      const slug = await uniqueSlug(payload, slugify(title));
      await payload.create({
        collection: COLLECTION,
        data: { ...data, slug } as never,
        user: user as never,
        overrideAccess: false,
      });
    }
  } catch (e) {
    console.error(e);
    return { error: "Gagal menyimpan. Periksa isian lalu coba lagi." };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard/services");
}

export async function deleteService(id: string): Promise<Result> {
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
    return { error: "Gagal menghapus layanan." };
  }
  revalidatePath("/", "layout");
}
