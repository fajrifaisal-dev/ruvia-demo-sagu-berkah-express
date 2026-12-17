import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://sagu-berkah-demo.vercel.app"
  ),
  title: "Sagu Berkah Express (SBE) — Jastip & Ekspedisi Surabaya ke Ambon",
  description:
    "Layanan jastip belanjaan marketplace & ekspedisi Surabaya ke Kota Ambon tanpa minimum berat. Via Container Rp 12.000/kg (12–14 hari) & Via Kapal Pelni Rp 19.000/kg (4–7 hari).",
  keywords: [
    "Sagu Berkah Express",
    "Jastip Surabaya Ambon",
    "Ekspedisi Surabaya Ambon",
    "Kirim Paket Surabaya Maluku",
    "Jastip Shopee Ambon",
    "Kapal Pelni Surabaya Ambon",
    "Container Surabaya Ambon",
  ],
  openGraph: {
    title: "Sagu Berkah Express — Kirim Belanjaan Surabaya ke Kota Ambon",
    description:
      "Tanpa minimum berat! Container Rp 12.000/kg (12–14 hari) & Kapal Pelni Rp 19.000/kg (4–7 hari). Cek ongkir & salin alamat gudang Surabaya di sini.",
    type: "website",
    locale: "id_ID",
    siteName: "Sagu Berkah Express",
    images: [
      {
        url: "/images/logo-sbe.png",
        width: 512,
        height: 512,
        alt: "Logo Sagu Berkah Express",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#0F2B5B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
