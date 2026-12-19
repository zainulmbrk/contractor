import { redirect } from "next/navigation";
import { headers } from "next/headers";
import Link from "next/link";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  FaHome,
  FaCog,
  FaBuilding,
  FaQuoteLeft,
  FaTools,
  FaQuestionCircle,
} from "react-icons/fa";
import LogoutButton from "./LogoutButton";

export const dynamic = "force-dynamic";

const linkClass =
  "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-gray-300 hover:bg-white/10 hover:text-white transition-colors";

export default async function PanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) redirect("/dashboard/login");

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <aside className="md:w-64 shrink-0 bg-primary-dark text-white p-5 flex flex-col gap-6">
        <div>
          <p className="font-bold text-lg">Dashboard</p>
          <p className="text-xs text-gray-400 truncate">{user.email}</p>
        </div>

        <nav className="flex md:flex-col gap-1 flex-wrap">
          <Link href="/dashboard" className={linkClass}>
            <FaHome /> Ringkasan
          </Link>
          <Link href="/dashboard/settings" className={linkClass}>
            <FaCog /> Pengaturan Situs
          </Link>
          <Link href="/dashboard/projects" className={linkClass}>
            <FaBuilding /> Proyek
          </Link>
          <Link href="/dashboard/testimonials" className={linkClass}>
            <FaQuoteLeft /> Testimoni
          </Link>
          <Link href="/dashboard/services" className={linkClass}>
            <FaTools /> Layanan
          </Link>
          <Link href="/dashboard/faqs" className={linkClass}>
            <FaQuestionCircle /> FAQ
          </Link>
        </nav>

        <div className="md:mt-auto flex md:flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            className="text-xs text-gray-400 hover:text-white"
          >
            Lihat website ↗
          </Link>
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 p-5 md:p-10 min-w-0">{children}</main>
    </div>
  );
}
