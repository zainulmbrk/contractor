import type { CollectionConfig } from "payload";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: { singular: "Testimoni", plural: "Testimoni" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "project", "rating", "updatedAt"],
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "name", label: "Nama Klien", type: "text", required: true },
    { name: "role", label: "Peran", type: "text", required: true },
    { name: "project", label: "Proyek", type: "text", required: true },
    { name: "location", label: "Lokasi", type: "text", required: true },
    { name: "rating", label: "Rating (1-5)", type: "number", min: 1, max: 5, defaultValue: 5, required: true },
    { name: "comment", label: "Komentar", type: "textarea", required: true },
    { name: "avatar", label: "Foto Klien (opsional)", type: "upload", relationTo: "media" },
  ],
};
