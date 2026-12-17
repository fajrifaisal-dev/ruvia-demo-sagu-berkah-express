"use client";

import { useState } from "react";
import { Check, Copy, User } from "lucide-react";
import {
  formatIdentityName,
  SBE_ADDRESSES,
  SBE_CONTACT,
} from "@/lib/sbe-data";

export default function AddressGeneratorSection() {
  const [buyerName, setBuyerName] = useState<string>("");
  const [copiedField, setCopiedField] = useState<"name" | "address" | "all" | null>(
    null
  );

  const formattedName = formatIdentityName(buyerName);
  const warehouseAddress = SBE_ADDRESSES.surabaya.fullAddress;

  const copyToClipboard = async (
    text: string,
    field: "name" | "address" | "all"
  ) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  const fullCopyText = `Nama Penerima: ${formattedName}\nNo. HP: ${SBE_CONTACT.whatsappRaw}\nAlamat: ${warehouseAddress}`;

  return (
    <section id="cara-kirim" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Centered Header (DST rhythm) */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99B32]">
            Proses Pengiriman
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2B5B] sm:text-3xl">
            Mudah, Cepat, dan Transparan
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-500 sm:text-base">
            Alur pengiriman belanjaan marketplace melalui Sagu Berkah Express dirancang praktis mulai dari checkout hingga paket diambil di Ambon.
          </p>
        </div>

        {/* 3 Clean White Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C99B32]">
              &mdash; Tahap 01
            </p>
            <h3 className="mt-2 text-lg font-extrabold text-[#0F2B5B]">
              Checkout Belanjaan Marketplace
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Belanja di Shopee, Tokopedia, atau TikTok Shop seperti biasa. Pastikan pembayaran <strong>lunas (Non-COD)</strong> karena Gudang Surabaya tidak menerima paket COD.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#0F2B5B]/15 bg-white p-6 shadow-sm">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C99B32]">
              &mdash; Tahap 02
            </p>
            <h3 className="mt-2 text-lg font-extrabold text-[#0F2B5B]">
              Isi Alamat Gudang SBE Surabaya
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Masukkan nama Anda di generator bawah ini agar format identitas{" "}
              <span className="font-mono text-xs font-bold text-[#0F2B5B]">
                Nama - SBE - 085337130368
              </span>{" "}
              dan alamat Karangmenjangan bisa langsung disalin.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C99B32]">
              &mdash; Tahap 03
            </p>
            <h3 className="mt-2 text-lg font-extrabold text-[#0F2B5B]">
              Pantau &amp; Ambil di Kantor Ambon
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Setelah paket tiba di Surabaya, tim kami menimbang dan memberangkatkannya via Container atau Kapal Pelni hingga siap diambil di Kantor SBE Ambon.
            </p>
          </div>
        </div>

        {/* Clean White + Navy Accent Generator Box */}
        <div
          id="generator-alamat"
          className="mt-10 scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md"
        >
          <div className="h-1 w-full bg-gradient-to-r from-[#0F2B5B] via-[#1a4388] to-[#D4A11E]" />

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            {/* Left Input */}
            <div className="lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C99B32]">
                Fitur Khusus Pelanggan Jastip
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold text-[#0F2B5B]">
                1-Klik Salin Alamat Gudang Surabaya
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Ketik nama Anda di bawah agar format penerima dan alamat gudang transit tersusun rapi tanpa salah ketik.
              </p>

              <div className="mt-5">
                <label
                  htmlFor="buyer-name-input"
                  className="mb-1.5 block text-xs font-bold text-slate-700"
                >
                  Nama Lengkap Anda
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="buyer-name-input"
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Contoh: Rina Wattimena"
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400 focus:border-[#0F2B5B] focus:ring-4 focus:ring-[#0F2B5B]/10"
                  />
                </div>
              </div>
            </div>

            {/* Right Output Fields */}
            <div className="space-y-3.5 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Format Identitas Penerima
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(formattedName, "name")}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#0F2B5B] transition-colors hover:bg-slate-100"
                  >
                    {copiedField === "name" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Nama</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 font-mono text-sm font-extrabold text-[#0F2B5B] sm:text-base">
                  {formattedName}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Alamat Gudang Transit Surabaya
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(warehouseAddress, "address")}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#0F2B5B] transition-colors hover:bg-slate-100"
                  >
                    {copiedField === "address" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-800">
                  {SBE_ADDRESSES.surabaya.recipientOrg}
                  <br />
                  {SBE_ADDRESSES.surabaya.street}, {SBE_ADDRESSES.surabaya.cityProvince}
                </p>
              </div>

              <button
                type="button"
                onClick={() => copyToClipboard(fullCopyText, "all")}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2B5B] px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#0a1e42] active:scale-[0.99]"
              >
                {copiedField === "all" ? (
                  <>
                    <Check className="h-4 w-4 text-[#EAB308]" />
                    <span>Nama &amp; Alamat Gudang Berhasil Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#EAB308]" />
                    <span>Salin Semua (Nama Penerima + Alamat Gudang)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
