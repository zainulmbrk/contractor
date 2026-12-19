"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import type { SiteSettings } from "@/lib/cms";

type Result = { ok: true } | { ok: false; error: string };

export async function updateSiteSettings(input: SiteSettings): Promise<Result> {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return { ok: false, error: "Sesi berakhir, silakan login ulang." };

  const t = (s: string | undefined) => (s ?? "").trim();

  try {
    await payload.updateGlobal({
      slug: "site-settings" as never,
      user,
      overrideAccess: false,
      data: {
        companyName: t(input.companyName),
        // "0812..." otomatis jadi "62812...", hanya angka yang disimpan
        whatsapp: t(input.whatsapp).replace(/\D/g, "").replace(/^0/, "62"),
        phone: t(input.phone),
        email: t(input.email),
        address: t(input.address),
        addressDetail: t(input.addressDetail),
        hours: (input.hours ?? [])
          .map((h) => ({ label: t(h.label), value: t(h.value) }))
          .filter((h) => h.label && h.value),
        socials: {
          instagram: t(input.socials?.instagram),
          facebook: t(input.socials?.facebook),
          youtube: t(input.socials?.youtube),
          linkedin: t(input.socials?.linkedin),
        },
      } as never,
    });
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Gagal menyimpan. Periksa isian lalu coba lagi." };
  }
}