import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | Karya Abadi Bangunan",
  robots: { index: false, follow: false },
};

export default function DashboardRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
