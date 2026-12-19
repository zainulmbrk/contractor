"use server";

import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type Result = { error: string } | void;

const COLLECTION = "projects" as never;
const CATEGORIES = ["rumah-tinggal", "renovasi", "interior", "komersial"];
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB per foto
const MAX_GALLERY = 12;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

async function requireUser() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  return { payload, user };
}

function validateImage(file: File): string | null {
  if (!file.type.startsWith("image/")) return `"${file.name}" bukan file gambar.`;
  if (file.size > MAX_SIZE) return `"${file.name}" lebih dari 5 MB.`;
  return null;
}

async function uploadImage(payload: Payload, user: unknown, file: File, alt: string) {
  const media = await payload.create({
    collection: "media",
    data: { alt },
    file: {
      data: Buffer.from(await file.arrayBuffer()),
      mimetype: file.type,
      name: file.name,
      size: file.size,
    },
    user: user as never,
    overrideAccess: false,
  });
  return String(media.id);
}

export async function saveProject(formData: FormData): Promise<Result> {
  const { payload, user } = await requireUser();
  if (!user) return { error: "Sesi berakhir, silakan login ulang." };

  const id = String(formData.get("id") ?? "");
  const s = (k: string) => String(formData.get(k) ?? "").trim();

  const title = s("title");
  const category = s("category");
  const location = s("location");
  const year = s("year");
  const description = s("description");

  if (!title || !location || !year || !description)
    return { error: "Judul, lokasi, tahun, dan deskripsi wajib diisi." };
  if (!CATEGORIES.includes(category)) return { error: "Pilih kategori proyek." };

  const slug = slugify(s("slug") || title);
  if (!slug) return { error: "Slug tidak valid." };

  const dup = await payload.find({
    collection: COLLECTION,
    where: id
      ? { and: [{ slug: { equals: slug } }, { id: { not_equals: id } }] }
      : { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  });
  if (dup.totalDocs > 0) return { error: `Slug "${slug}" sudah dipakai proyek lain.` };

  const mainRaw = formData.get("image");
  const main = mainRaw instanceof File && mainRaw.size > 0 ? mainRaw : null;
  if (!id && !main) return { error: "Foto utama wajib diunggah." };

  const newGallery = formData
    .getAll("galleryNew")
    .filter((f): f is File => f instanceof File && f.size > 0);

  for (const f of [main, ...newGallery]) {
    if (!f) continue;
    const err = validateImage(f);
    if (err) return { error: err };
  }

  // Galeri lama yang dipertahankan (yang tidak dicentang "hapus")
  let keptGallery: string[] = [];
  if (id) {
    const existing = (await payload.findByID({
      collection: COLLECTION,
      id,
      depth: 0,
    })) as unknown as { gallery?: { image: string }[] };
    const remove = new Set(formData.getAll("removeGallery").map(String));
    keptGallery = (existing.gallery ?? [])
      .map((g, i) => ({ image: String(g.image), i }))
      .filter((x) => !remove.has(String(x.i)))
      .map((x) => x.image);
  }

  if (keptGallery.length + newGallery.length > MAX_GALLERY)
    return { error: `Galeri maksimal ${MAX_GALLERY} foto.` };

  try {
    const mainId = main ? await uploadImage(payload, user, main, title) : undefined;
    const newIds: string[] = [];
    for (const f of newGallery) newIds.push(await uploadImage(payload, user, f, title));

    const data = {
      title,
      slug,
      category,
      location,
      year,
      duration: s("duration"),
      landArea: s("landArea"),
      buildingArea: s("buildingArea"),
      description,
      challenge: s("challenge"),
      solution: s("solution"),
      features: s("features")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((text) => ({ text })),
      gallery: [...keptGallery, ...newIds].map((image) => ({ image })),
      ...(mainId ? { image: mainId } : {}),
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
  redirect("/dashboard/projects"); // di luar try/catch karena redirect bekerja dengan melempar
}

export async function deleteProject(id: string): Promise<Result> {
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
    return { error: "Gagal menghapus proyek." };
  }
  revalidatePath("/", "layout");
}
