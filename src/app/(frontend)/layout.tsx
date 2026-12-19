import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Karya Abadi Bangunan",
  description: "Jasa kontraktor, renovasi, dan desain 3D",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`relative ${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}