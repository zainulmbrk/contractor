import { z } from "zod";

export const consultationSchema = z.object({
  fullName: z
    .string()
    .min(3, "Nama lengkap minimal 3 karakter")
    .max(50, "Nama terlalu panjang"),
  email: z
    .string()
    .email("Format email tidak valid (contoh: nama@email.com)"),
  phone: z
    .string()
    .min(10, "Nomor WhatsApp/HP minimal 10 digit")
    .max(15, "Nomor WhatsApp/HP maksimal 15 digit")
    .regex(/^[0-9+]+$/, "Nomor HP hanya boleh berisi angka dan tanda '+'"),
  serviceType: z.string({
    required_error: "Silakan pilih jenis layanan",
  }).min(1, "Silakan pilih jenis layanan"),
  budget: z.string().optional(),
  message: z
    .string()
    .min(10, "Pesan / detail proyek minimal 10 karakter")
    .max(1000, "Pesan maksimal 1000 karakter"),
});

export type ConsultationFormValues = z.infer<typeof consultationSchema>;