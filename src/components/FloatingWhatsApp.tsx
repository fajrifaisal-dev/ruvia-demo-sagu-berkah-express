"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink, SBE_CONTACT } from "@/lib/sbe-data";

export default function FloatingWhatsApp() {
  const waHref = buildWhatsAppLink(
    "Halo Admin Sagu Berkah Express, saya ingin menanyakan info pengiriman paket Surabaya ke Ambon."
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi Admin ${SBE_CONTACT.brandName}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0F2B5B] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/25 transition-all hover:bg-[#0a1e42] active:scale-95"
    >
      <MessageCircle className="h-4 w-4 text-[#EAB308]" />
      <span>Hubungi Kami</span>
    </a>
  );
}
