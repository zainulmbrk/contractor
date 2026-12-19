// @ts-nocheck
import { getPayload } from "payload";
import config from "@payload-config";
import { headers } from "next/headers";
import fs from "node:fs";
import path from "node:path";
import { detailedServicesData } from "@/lib/data/ServicesData";

export const dynamic = "force-dynamic";

const iconKeys = {
  "pembangunan-baru": "home",
  "renovasi-bangunan": "tools",
  "desain-3d": "draft",
  "interior-custom": "couch",
};

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return Response.json({ error: "Seed nonaktif di production" }, { status: 403 });
  }

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) {
    return Response.json(
      { error: "Login dulu di /admin, lalu buka ulang halaman ini" },
      { status: 401 },
    );
  }

  const log: string[] = [];

  for (const [index, sv] of detailedServicesData.entries()) {
    const existing = await payload.find({
      collection: "services",
      where: { slug: { equals: sv.id } },
      limit: 1,
    });
    if (existing.totalDocs > 0) {
      log.push(`Dilewati (sudah ada): ${sv.id}`);
      continue;
    }

    const filePath = path.join(process.cwd(), "public", sv.imageUrl);
    if (!fs.existsSync(filePath)) {
      log.push(`File tidak ditemukan: ${sv.imageUrl} (${sv.id} dilewati)`);
      continue;
    }

    const media = await payload.create({
      collection: "media",
      data: { alt: sv.title },
      filePath,
    });

    await payload.create({
      collection: "services",
      data: {
        title: sv.title,
        slug: sv.id,
        subtitle: sv.subtitle,
        description: sv.description,
        icon: iconKeys[sv.id] ?? "home",
        order: index + 1,
        image: String(media.id),
        features: sv.features.map((text) => ({ text })),
      },
    });
    log.push(`Dibuat: ${sv.id}`);
  }

  return Response.json({ log });
}
