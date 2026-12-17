"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { buildWhatsAppLink, SBE_CONTACT } from "@/lib/sbe-data";

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Cara Kirim", href: "#cara-kirim" },
  { label: "Kantor & Gudang", href: "#alamat" },
  { label: "Lacak Resi", href: "#lacak" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const waHref = buildWhatsAppLink(
    "Halo Admin Sagu Berkah Express, saya ingin bertanya tentang layanan kirim paket Surabaya ke Ambon."
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#beranda"
          className="flex items-center gap-3 focus:outline-none"
          aria-label="Sagu Berkah Express Beranda"
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white p-0.5">
            <Image
              src="/images/logo-sbe.png"
              alt="Logo Sagu Berkah Express"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-[#0F2B5B] sm:text-lg">
              {SBE_CONTACT.brandName}
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Jastip &amp; Ekspedisi Surabaya &ndash; Ambon
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Navigasi Utama"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-[#0F2B5B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Gold Pill WhatsApp Button (like JLog & DST) */}
        <div className="hidden lg:flex">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#C99B32] px-7 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-[#b58927] active:scale-[0.98]"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-2 shadow-lg lg:hidden">
          <nav className="flex flex-col divide-y divide-slate-100" aria-label="Navigasi Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-semibold text-slate-700 transition-colors hover:text-[#0F2B5B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-full bg-[#C99B32] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b58927]"
            >
              WhatsApp Admin ({SBE_CONTACT.whatsappDisplay})
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
