import type { CollectionConfig } from "payload";

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: "Proyek", plural: "Proyek" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "year", "updatedAt"],
  },
  access: {
    read: () => true, // website publik boleh membaca
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "title", label: "Judul Proyek", type: "text", required: true },
    {
      name: "slug",
      label: "Slug (untuk URL)",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { description: "Contoh: modern-minimalist-house (huruf kecil, pakai tanda hubung)" },
    },
    {
      name: "category",
      label: "Kategori",
      type: "select",
      required: true,
      options: [
        { label: "Rumah Tinggal", value: "rumah-tinggal" },
        { label: "Renovasi", value: "renovasi" },
        { label: "Interior Custom", value: "interior" },
        { label: "Komersial", value: "komersial" },
      ],
    },
    { name: "location", label: "Lokasi", type: "text", required: true },
    { name: "year", label: "Tahun", type: "text", required: true },
    { name: "duration", label: "Durasi", type: "text" },
    { name: "landArea", label: "Luas Tanah", type: "text" },
    { name: "buildingArea", label: "Luas Bangunan", type: "text" },
    { name: "image", label: "Foto Utama", type: "upload", relationTo: "media", required: true },
    {
      name: "gallery",
      label: "Galeri",
      type: "array",
      fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
    },
    { name: "description", label: "Deskripsi", type: "textarea", required: true },
    { name: "challenge", label: "Tantangan Proyek", type: "textarea" },
    { name: "solution", label: "Solusi Teknikal", type: "textarea" },
    {
      name: "features",
      label: "Cakupan Pekerjaan",
      type: "array",
      fields: [{ name: "text", label: "Item", type: "text", required: true }],
    },
  ],
};