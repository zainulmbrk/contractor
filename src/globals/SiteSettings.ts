import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Pengaturan Situs",
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "companyName", label: "Nama Perusahaan", type: "text", required: true },
    {
      name: "whatsapp",
      label: "Nomor WhatsApp",
      type: "text",
      required: true,
      admin: { description: "Awali dengan 62, tanpa spasi atau tanda +. Contoh: 6281234567890" },
    },
    {
      name: "phone",
      label: "Nomor Telepon (tampilan)",
      type: "text",
      required: true,
      admin: { description: "Contoh: +62 812-3456-7890" },
    },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "address", label: "Alamat", type: "text", required: true },
    {
      name: "addressDetail",
      label: "Kota / Provinsi / Kode Pos",
      type: "text",
      admin: { description: "Contoh: Tangerang Selatan, Banten 15331" },
    },
    {
      name: "hours",
      label: "Jam Operasional",
      type: "array",
      fields: [
        { name: "label", label: "Hari", type: "text", required: true },
        { name: "value", label: "Jam", type: "text", required: true },
      ],
    },
    {
      name: "socials",
      label: "Sosial Media",
      type: "group",
      fields: [
        { name: "instagram", label: "Instagram (URL)", type: "text" },
        { name: "facebook", label: "Facebook (URL)", type: "text" },
        { name: "youtube", label: "YouTube (URL)", type: "text" },
        { name: "linkedin", label: "LinkedIn (URL)", type: "text" },
      ],
    },
  ],
};