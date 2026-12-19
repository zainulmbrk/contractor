import type { CollectionConfig } from "payload";
import { serviceIconOptions } from "../lib/service-icon-options";

export const Services: CollectionConfig = {
  slug: "services",
  labels: { singular: "Layanan", plural: "Layanan" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "order", "updatedAt"],
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "title", label: "Judul Layanan", type: "text", required: true },
    {
      name: "slug",
      label: "Slug (anchor di halaman Layanan)",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    { name: "subtitle", label: "Subjudul", type: "text", required: true },
    { name: "description", label: "Deskripsi", type: "textarea", required: true },
    {
      name: "icon",
      label: "Ikon",
      type: "select",
      required: true,
      defaultValue: "home",
      options: serviceIconOptions.map((o) => ({ label: o.label, value: o.value })),
    },
    { name: "order", label: "Urutan tampil", type: "number", defaultValue: 0 },
    { name: "image", label: "Foto", type: "upload", relationTo: "media", required: true },
    {
      name: "features",
      label: "Poin Layanan",
      type: "array",
      fields: [{ name: "text", label: "Item", type: "text", required: true }],
    },
  ],
};
