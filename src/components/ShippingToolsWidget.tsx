"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  buildWhatsAppLink,
  formatRupiah,
  SAMPLE_TRACKING_PACKAGES,
  SBE_CONTACT,
  SHIPPING_SERVICES,
  type ShippingModeId,
  type TrackingPackage,
} from "@/lib/sbe-data";

export default function ShippingToolsWidget() {
  const [activeTab, setActiveTab] = useState<"tracking" | "calculator">("tracking");

  // Calculator state
  const [selectedMode, setSelectedMode] = useState<ShippingModeId>("container");
  const [weightInput, setWeightInput] = useState<string>("2");

  // Tracking state
  const [resiInput, setResiInput] = useState<string>("");
  const [trackingError, setTrackingError] = useState<string>("");
  const [selectedPackage, setSelectedPackage] = useState<TrackingPackage | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#kalkulator") {
        setActiveTab("calculator");
      } else if (window.location.hash === "#lacak") {
        setActiveTab("tracking");
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      const href = anchor?.getAttribute("href");
      if (href === "#kalkulator") {
        setActiveTab("calculator");
      } else if (href === "#lacak") {
        setActiveTab("tracking");
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    document.addEventListener("click", handleAnchorClick);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  useEffect(() => {
    if (!selectedPackage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPackage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPackage]);

  const currentService =
    SHIPPING_SERVICES.find((s) => s.id === selectedMode) ?? SHIPPING_SERVICES[0];

  const parsedWeight = Math.max(0, parseFloat(weightInput.replace(",", ".")) || 0);
  const estimatedTotal = parsedWeight * currentService.pricePerKg;

  const waCalculatorUrl = buildWhatsAppLink(
    `Halo Admin Sagu Berkah Express, saya ingin kirim paket Surabaya ke Ambon.\n\n` +
      `• Layanan: ${currentService.name} (${formatRupiah(currentService.pricePerKg)}/kg)\n` +
      `• Estimasi Berat: ${parsedWeight || 1} kg\n` +
      `• Estimasi Ongkir: ${formatRupiah(
        (parsedWeight || 1) * currentService.pricePerKg
      )}\n` +
      `• Estimasi Tiba: ${currentService.estimateDays}\n\n` +
      `Mohon info jadwal kapal terdekat ya Admin. Terima kasih!`
  );

  const handleTrackSearch = (query?: string) => {
    const code = (query ?? resiInput).trim().toUpperCase();
    if (!code) {
      setTrackingError("Masukkan nomor resi atau pilih salah satu resi contoh.");
      return;
    }

    const found = SAMPLE_TRACKING_PACKAGES.find(
      (pkg) => pkg.resi.toUpperCase() === code
    );

    if (!found) {
      setTrackingError(
        `Nomor resi "${code}" tidak ditemukan di data demo. Coba klik salah satu resi contoh di bawah.`
      );
      return;
    }

    setTrackingError("");
    setResiInput(found.resi);
    setSelectedPackage(found);
  };

  return (
    <section
      id="lacak"
      className="relative z-20 -mt-12 scroll-mt-28 pb-12 sm:-mt-14 sm:pb-16"
    >
      <div id="kalkulator" className="scroll-mt-32" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/10">
          {/* Top Navy-Gold Accent Line */}
          <div className="h-[3px] w-full bg-gradient-to-r from-[#0F2B5B] via-[#1a4388] to-[#D4A11E]" />

          {/* Compact Header: Tabs Left, Live Status Right */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5 sm:px-7">
            <div
              className="inline-flex rounded-xl bg-slate-100 p-1"
              role="tablist"
              aria-label="Lacak Resi dan Kalkulator Ongkir"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "tracking"}
                onClick={() => setActiveTab("tracking")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  activeTab === "tracking"
                    ? "bg-[#0F2B5B] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F2B5B]"
                }`}
              >
                <Search className="h-4 w-4" />
                <span>Lacak Paket</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "calculator"}
                onClick={() => setActiveTab("calculator")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  activeTab === "calculator"
                    ? "bg-[#C99B32] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F2B5B]"
                }`}
              >
                <Calculator className="h-4 w-4" />
                <span>Kalkulator Ongkir</span>
              </button>
            </div>

            <div className="hidden items-center gap-2 text-xs font-medium text-slate-500 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Tracking Real-Time &amp; Tarif Transparan</span>
            </div>
          </div>

          {/* Body */}
          <div className="px-5 py-5 sm:px-7 sm:py-6">
            {activeTab === "tracking" ? (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#0F2B5B]">
                    Cek Status Pengiriman Paket (Nomor Resi)
                  </p>
                  <span className="font-mono text-xs text-slate-400">
                    Format: SBE-2612-001
                  </span>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleTrackSearch();
                  }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={resiInput}
                      onChange={(e) => {
                        setResiInput(e.target.value);
                        if (trackingError) setTrackingError("");
                      }}
                      placeholder="Masukkan nomor resi pengiriman Anda..."
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-semibold text-slate-800 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-[#0F2B5B] focus:ring-4 focus:ring-[#0F2B5B]/10"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F2B5B] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#0a1e42] active:scale-[0.98]"
                  >
                    <span>Lacak Sekarang</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {trackingError && (
                  <p className="mt-2.5 text-xs font-medium text-amber-700">
                    {trackingError}
                  </p>
                )}

                {/* 3 Clean Sample Receipt Buttons */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-400">
                    Resi contoh:
                  </span>
                  {SAMPLE_TRACKING_PACKAGES.map((pkg) => (
                    <button
                      key={pkg.resi}
                      type="button"
                      onClick={() => handleTrackSearch(pkg.resi)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2B5B] hover:bg-[#0F2B5B]/5 hover:text-[#0F2B5B]"
                    >
                      <span className="font-mono font-bold text-[#0F2B5B]">
                        {pkg.resi}
                      </span>
                      <span className="hidden text-slate-400 sm:inline">&bull;</span>
                      <span className="hidden text-slate-500 sm:inline">
                        {pkg.statusLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#0F2B5B]">
                    Estimasi Ongkir Surabaya &rarr; Kota Ambon
                  </p>
                  <span className="text-xs text-slate-400">
                    Langsung terhubung ke WhatsApp Admin SBE
                  </span>
                </div>

                {/* Single Clean Horizontal Form Row */}
                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <select
                      aria-label="Pilih Moda Pengiriman"
                      value={selectedMode}
                      onChange={(e) =>
                        setSelectedMode(e.target.value as ShippingModeId)
                      }
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#0F2B5B] focus:ring-4 focus:ring-[#0F2B5B]/10"
                    >
                      <option value="container">
                        Container &mdash; Rp 12.000/kg (12&ndash;14 Hari)
                      </option>
                      <option value="pelni">
                        Kapal Pelni &mdash; Rp 19.000/kg (4&ndash;7 Hari)
                      </option>
                    </select>
                  </div>

                  <div className="relative sm:col-span-3">
                    <input
                      type="number"
                      min="0.1"
                      step="0.5"
                      inputMode="decimal"
                      value={weightInput}
                      onChange={(e) => setWeightInput(e.target.value)}
                      placeholder="Berat (kg)"
                      aria-label="Berat paket dalam kilogram"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-3.5 pr-10 text-sm font-bold text-slate-900 outline-none focus:border-[#0F2B5B] focus:ring-4 focus:ring-[#0F2B5B]/10"
                    />
                    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      Kg
                    </span>
                  </div>

                  <div className="sm:col-span-4">
                    <a
                      href={waCalculatorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C99B32] px-4 text-sm font-bold text-white transition-all hover:bg-[#b58927] active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Kirim via WA</span>
                    </a>
                  </div>
                </div>

                {/* Slim Live Calculation Strip */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/90 px-4 py-2.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Estimasi Ongkir:
                    </span>
                    <span className="text-base font-extrabold text-[#0F2B5B] sm:text-lg">
                      {formatRupiah(estimatedTotal)}
                    </span>
                    <span className="text-xs text-slate-500">
                      ({parsedWeight || 0} kg &bull; Est. {currentService.estimateDays})
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[1, 2, 5, 10].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeightInput(String(w))}
                        className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                          parsedWeight === w
                            ? "bg-[#0F2B5B] text-white"
                            : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {w} kg
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Clean Bottom Checkmarks Footer */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  <strong className="text-slate-700">Tanpa Min. Berat</strong> / Container &amp; Pelni
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  <strong className="text-slate-700">Jastip Marketplace</strong> &amp; Retail
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  <strong className="text-slate-700">Kantor:</strong> Surabaya &amp; Kota Ambon
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tracking Result Modal Popup */}
      {selectedPackage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tracking-modal-title"
          onClick={() => setSelectedPackage(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between bg-[#0F2B5B] px-6 py-4 text-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EAB308]">
                  Status Pelacakan Paket
                </p>
                <h3
                  id="tracking-modal-title"
                  className="mt-0.5 font-mono text-lg font-extrabold"
                >
                  {selectedPackage.resi}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPackage(null)}
                className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Tutup popup lacak paket"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <div
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
                  selectedPackage.statusTone === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                    : selectedPackage.statusTone === "info"
                    ? "border-sky-200 bg-sky-50 text-sky-950"
                    : "border-amber-200 bg-amber-50 text-amber-950"
                }`}
              >
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider opacity-75">
                    Status Terkini
                  </span>
                  <span className="text-base font-extrabold">
                    {selectedPackage.statusLabel}
                  </span>
                </div>
                <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-2xs">
                  {selectedPackage.estimatedArrival}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm">
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500">
                    Nama Penerima
                  </span>
                  <span className="font-bold text-slate-900">
                    {selectedPackage.recipientName}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500">
                    Layanan &amp; Berat
                  </span>
                  <span className="font-bold text-slate-900">
                    {selectedPackage.modeLabel} ({selectedPackage.weightKg} kg)
                  </span>
                </div>
                <div className="col-span-2 border-t border-slate-200 pt-2.5">
                  <span className="block text-[11px] font-semibold text-slate-500">
                    Detail Paket &amp; Ongkir
                  </span>
                  <span className="font-semibold text-slate-800">
                    {selectedPackage.itemSummary} &mdash;{" "}
                    <strong className="text-[#0F2B5B]">
                      {formatRupiah(selectedPackage.totalCost)}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Riwayat Perjalanan Paket
                </h4>
                <ol className="relative space-y-5 border-l-2 border-slate-200 pl-6">
                  {selectedPackage.events.map((event, idx) => {
                    const isCurrent = event.status === "current";
                    const isDone = event.status === "completed";
                    return (
                      <li key={idx} className="relative">
                        <span
                          className={`absolute -left-[33px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                            isCurrent
                              ? "border-[#0F2B5B] bg-[#EAB308] text-[#0F2B5B]"
                              : isDone
                              ? "border-[#0F2B5B] bg-[#0F2B5B] text-white"
                              : "border-slate-300 bg-white text-slate-300"
                          }`}
                        >
                          {isDone || isCurrent ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                          )}
                        </span>

                        <div
                          className={
                            event.status === "pending" ? "opacity-55" : "opacity-100"
                          }
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-bold text-slate-900">
                              {event.title}
                            </p>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {event.timestamp}
                            </span>
                          </div>
                          <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-[#0F2B5B]">
                            <MapPin className="h-3 w-3 shrink-0 text-[#C99B32]" />
                            {event.location}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {event.note}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedPackage(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Tutup
                </button>
                <a
                  href={buildWhatsAppLink(
                    `Halo Admin ${SBE_CONTACT.brandName}, saya ingin konfirmasi update paket dengan nomor resi ${selectedPackage.resi} atas nama ${selectedPackage.recipientName}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2B5B] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0a1e42]"
                >
                  <MessageCircle className="h-4 w-4 text-[#EAB308]" />
                  <span>Konfirmasi via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
