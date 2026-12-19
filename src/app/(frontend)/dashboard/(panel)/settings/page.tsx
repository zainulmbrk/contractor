import { getSiteSettings } from "@/lib/cms";
import SettingsForm from "./SettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-dark">Pengaturan Situs</h1>
        <p className="text-sm text-text-muted">
          Perubahan di sini langsung tampil di footer, halaman Kontak, dan tombol WhatsApp.
        </p>
      </div>
      <SettingsForm defaults={settings} />
    </div>
  );
}
