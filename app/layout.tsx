import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bengkalis Map 3D - Peta Interaktif Three.js Kabupaten Bengkalis",
  description:
    "Visualisasi peta 3D interaktif Kabupaten Bengkalis berbasis Three.js mencakup 11 kecamatan, 155 desa, rute kapal Roro/Ferry, dan jaringan jalan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased bg-[#0f172a] text-slate-900">{children}</body>
    </html>
  );
}
