import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import AddressGeneratorSection from "@/components/AddressGeneratorSection";
import CopyTextButton from "@/components/CopyTextButton";
import FaqAccordion from "@/components/FaqAccordion";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Navbar from "@/components/Navbar";
import ShippingToolsWidget from "@/components/ShippingToolsWidget";
import {
  buildWhatsAppLink,
  formatRupiah,
  SBE_ADDRESSES,
  SBE_CONTACT,
  SHIPPING_SERVICES,
} from "@/lib/sbe-data";

export default function HomePage() {
  const waGeneralUrl = buildWhatsAppLink(
    "Halo Admin Sagu Berkah Express, saya ingin menanyakan jadwal kapal & cara kirim paket Surabaya ke Ambon."
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        {/* PRECISION HERO: BRIGHT SKY + SBE COURIER + FLOATING PACKAGES & DST-STYLE PRECISION TEXT */}
        <section
          id="beranda"
          className="relative flex min-h-[500px] items-center overflow-hidden bg-sky-100 pt-10 pb-24 sm:min-h-[540px] sm:pt-12 sm:pb-28"
        >
          {/* Bright Sky, Smiling SBE Courier & Floating Packages Photo */}
          <Image
            src="/images/hero-courier.jpg"
            alt="Kurir Sagu Berkah Express dengan paket melayang di langit cerah siap kirim Surabaya ke Kota Ambon"
            fill
            priority
            className="object-cover object-[76%_center] sm:object-right"
          />

          {/* Subtle Airy Left Readability Wash (keeps sky & floating boxes vibrant) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/75 via-white/30 to-transparent sm:from-white/55 sm:via-white/15 sm:to-transparent"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg lg:max-w-xl">
              {/* Precision 2-Color Headline */}
              <h1 className="text-3xl font-black uppercase leading-[1.08] tracking-tight text-[#0F2B5B] sm:text-5xl">
                JASTIP &amp; EKSPEDISI
                <span className="mt-1 block text-[#C99B32]">
                  SURABAYA &ndash; AMBON
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-700 sm:text-base">
                Kirim belanjaan Shopee, Tokopedia, TikTok Shop, maupun paket retail ke Kota Ambon{" "}
                <strong className="font-bold text-[#0F2B5B]">
                  tanpa minimum berat
                </strong>{" "}
                via Container (Rp 12.000/kg) &amp; Kapal Pelni (Rp 19.000/kg).
              </p>

              {/* Distinct SBE CTA Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#generator-alamat"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2B5B] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0F2B5B]/20 transition-all hover:bg-[#0a1e42] active:scale-[0.98]"
                >
                  <Copy className="h-4 w-4 text-[#EAB308]" />
                  <span>Salin Alamat Gudang</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#kalkulator"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0F2B5B]/20 bg-white/90 px-5 py-3.5 text-sm font-bold text-[#0F2B5B] shadow-xs backdrop-blur-xs transition-all hover:border-[#0F2B5B] hover:bg-white active:scale-[0.98]"
                >
                  <Calculator className="h-4 w-4 text-[#C99B32]" />
                  <span>Hitung Ongkir</span>
                </a>
              </div>

              {/* Clean Minimal Tariff Footnote */}
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Tanpa Minimum Berat</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Container Rp 12rb/kg</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Pelni Rp 19rb/kg</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* OVERLAPPING CLEAN FLOATING CARD: LACAK PAKET & KALKULATOR ONGKIR */}
        <ShippingToolsWidget />

        {/* TENTANG SAGU BERKAH EXPRESS (Clean White 2-Column DST Style) */}
        <section id="tentang" className="scroll-mt-24 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99B32]">
                  Tentang Kami
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F2B5B] sm:text-4xl">
                  Tentang Sagu Berkah Express
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  <strong>Sagu Berkah Express (SBE)</strong> adalah mitra jasa titip belanjaan marketplace dan ekspedisi laut terpercaya rute{" "}
                  <strong className="text-slate-800">Surabaya menuju Kota Ambon (Maluku)</strong>. Kami membantu warga Ambon berbelanja lebih hemat dari Shopee, Tokopedia, maupun TikTok Shop tanpa terbebani syarat minimum berat.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Didukung armada pickup konsolidasi dari Gudang Transit Surabaya menuju pelabuhan untuk pemuatan via{" "}
                  <strong className="text-slate-800">Container</strong> maupun{" "}
                  <strong className="text-slate-800">Kapal Pelni / Ro-Ro</strong>, serta kantor pengambilan resmi di Batu Merah Dalam, Kota Ambon.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={waGeneralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F2B5B] px-7 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0a1e42]"
                  >
                    <span>Hubungi Kami</span>
                  </a>
                  <a
                    href="#generator-alamat"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#0F2B5B] transition-colors hover:border-[#0F2B5B]"
                  >
                    <span>Salin Alamat Gudang</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src="/images/hero-maritime.jpg"
                    alt="Armada pickup Sagu Berkah Express mengantar paket ke pelabuhan Ro-Ro dan kontainer"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LAYANAN & TARIF KAMI (Clean White Cards with Real Photos like DST) */}
        <section
          id="layanan"
          className="scroll-mt-24 border-y border-slate-100 bg-slate-50/60 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99B32]">
                Layanan &amp; Tarif Resmi
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2B5B] sm:text-3xl">
                Pilihan Pengiriman Fleksibel Tanpa Minimum Berat
              </h2>
              <p className="mt-2.5 text-sm text-slate-500 sm:text-base">
                Pilih layanan sesuai kebutuhan kecepatan dan anggaran belanjaan Anda dari Surabaya ke Kota Ambon.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {/* Card 1: Via Container */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-shadow hover:shadow-md">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-maritime.jpg"
                    alt="Pengiriman Via Container Surabaya Ambon"
                    fill
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0F2B5B] px-3 py-1 text-[11px] font-bold text-white">
                    Paling Hemat
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold text-[#0F2B5B]">
                    {SHIPPING_SERVICES[0].name}
                  </h3>
                  <p className="mt-1 text-xl font-black text-[#C99B32]">
                    {formatRupiah(SHIPPING_SERVICES[0].pricePerKg)}
                    <span className="text-xs font-semibold text-slate-500">
                      {" "}
                      / kg &bull; {SHIPPING_SERVICES[0].estimateDays}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {SHIPPING_SERVICES[0].description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                    {SHIPPING_SERVICES[0].highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card 2: Via Kapal Pelni */}
              <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#0F2B5B]/15 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-courier.jpg"
                    alt="Pengiriman Cepat Via Kapal Pelni Surabaya Ambon"
                    fill
                    className="object-cover object-right"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#C99B32] px-3 py-1 text-[11px] font-bold text-white">
                    Lebih Cepat
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold text-[#0F2B5B]">
                    {SHIPPING_SERVICES[1].name}
                  </h3>
                  <p className="mt-1 text-xl font-black text-[#C99B32]">
                    {formatRupiah(SHIPPING_SERVICES[1].pricePerKg)}
                    <span className="text-xs font-semibold text-slate-500">
                      {" "}
                      / kg &bull; {SHIPPING_SERVICES[1].estimateDays}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {SHIPPING_SERVICES[1].description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                    {SHIPPING_SERVICES[1].highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card 3: Jastip Marketplace & Gudang Konsolidasi */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-shadow hover:shadow-md">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/warehouse-ops.jpg"
                    alt="Gudang Transit & Konsolidasi Belanjaan Marketplace Surabaya"
                    fill
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0F2B5B] px-3 py-1 text-[11px] font-bold text-white">
                    Jastip Marketplace
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold text-[#0F2B5B]">
                    Jastip &amp; Konsolidasi Gudang
                  </h3>
                  <p className="mt-1 text-xl font-black text-[#C99B32]">
                    0 Kg
                    <span className="text-xs font-semibold text-slate-500">
                      {" "}
                      Minimum Berat &bull; Non-COD
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Kumpulkan belanjaan Shopee, Tokopedia, atau TikTok Shop di Gudang Karangmenjangan Surabaya untuk dikirim serentak ke Ambon.
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>Hemat ongkir lokal ke Surabaya</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>Pendataan paket sesuai identitas SBE</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>Konfirmasi admin saat tiba di Ambon</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROSEDUR PENGIRIMAN & 1-KLIK GENERATOR ALAMAT GUDANG */}
        <AddressGeneratorSection />

        {/* KANTOR & GUDANG RESMI (SBY & AMQ Code Cards like DST) */}
        <section
          id="alamat"
          className="scroll-mt-24 border-t border-slate-100 bg-slate-50/60 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99B32]">
                Konsultasi &amp; Lokasi Resmi
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2B5B] sm:text-3xl">
                Gudang Surabaya &amp; Kantor Ambon
              </h2>
              <p className="mt-2.5 text-sm text-slate-500 sm:text-base">
                Alamat resmi penerimaan paket belanjaan di Surabaya dan lokasi pengambilan paket di Kota Ambon.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {/* SBY Office Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0F2B5B] text-base font-black tracking-wider text-[#EAB308]">
                      SBY
                    </div>
                    <div>
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#C99B32]">
                        Gudang Transit / Penerimaan
                      </span>
                      <h3 className="text-lg font-extrabold text-[#0F2B5B]">
                        {SBE_ADDRESSES.surabaya.label}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        WA Admin: {SBE_CONTACT.whatsappDisplay}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-700">
                    <strong className="text-slate-900">
                      {SBE_ADDRESSES.surabaya.recipientOrg}
                    </strong>
                    <br />
                    {SBE_ADDRESSES.surabaya.street},{" "}
                    {SBE_ADDRESSES.surabaya.cityProvince}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {SBE_ADDRESSES.surabaya.note}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
                  <CopyTextButton
                    text={SBE_ADDRESSES.surabaya.fullAddress}
                    label="Salin Alamat Surabaya"
                  />
                  <a
                    href={SBE_ADDRESSES.surabaya.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-[#0F2B5B] hover:text-[#0F2B5B]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#C99B32]" />
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={waGeneralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[#0F2B5B] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0a1e42]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#EAB308]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* AMQ Office Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0F2B5B] text-base font-black tracking-wider text-[#EAB308]">
                      AMQ
                    </div>
                    <div>
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#C99B32]">
                        Kantor Pengambilan Paket
                      </span>
                      <h3 className="text-lg font-extrabold text-[#0F2B5B]">
                        {SBE_ADDRESSES.ambon.label}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        WA Admin: {SBE_CONTACT.whatsappDisplay}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-700">
                    <strong className="text-slate-900">
                      {SBE_ADDRESSES.ambon.recipientOrg}
                    </strong>
                    <br />
                    {SBE_ADDRESSES.ambon.street},{" "}
                    {SBE_ADDRESSES.ambon.cityProvince}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {SBE_ADDRESSES.ambon.note}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
                  <CopyTextButton
                    text={SBE_ADDRESSES.ambon.fullAddress}
                    label="Salin Alamat Ambon"
                  />
                  <a
                    href={SBE_ADDRESSES.ambon.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-[#0F2B5B] hover:text-[#0F2B5B]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#C99B32]" />
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={waGeneralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[#0F2B5B] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0a1e42]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#EAB308]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Clean Corporate Important Rules */}
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 border-l-4 border-l-[#0F2B5B] bg-white p-5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2B5B]" />
                <div>
                  <h4 className="text-sm font-extrabold text-[#0F2B5B]">
                    Tidak Menerima Paket COD
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Kantor / Gudang Surabaya{" "}
                    <strong>tidak menerima paket dengan metode pembayaran COD</strong>. Pastikan seluruh belanjaan marketplace sudah dilunasi.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 border-l-4 border-l-[#C99B32] bg-white p-5">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C99B32]" />
                <div>
                  <h4 className="text-sm font-extrabold text-[#0F2B5B]">
                    Wajib Packing Kayu / Double Wrap
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Untuk barang mudah pecah, cairan, atau elektronik harap menggunakan{" "}
                    <strong>packing kayu atau double wrap</strong> agar aman selama pelayaran laut.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99B32]">
                Pertanyaan Umum
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2B5B] sm:text-3xl">
                Sering Ditanyakan Pelanggan SBE
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      {/* DEEP NAVY CORPORATE FOOTER */}
      <footer className="bg-[#0F2B5B] text-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-1">
                  <Image
                    src="/images/logo-sbe.png"
                    alt="Logo Sagu Berkah Express"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <span className="block text-base font-extrabold text-white">
                    {SBE_CONTACT.brandName}
                  </span>
                  <span className="block text-xs text-slate-300">
                    Surabaya &bull; Kota Ambon (Maluku)
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                Layanan jastip belanjaan marketplace dan ekspedisi laut terpercaya rute Surabaya menuju Kota Ambon via Container &amp; Kapal Pelni tanpa minimum berat.
              </p>
              <div className="mt-4 space-y-1.5 text-sm">
                <a
                  href={waGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-200 transition-colors hover:text-[#EAB308]"
                >
                  <MessageCircle className="h-4 w-4 text-[#EAB308]" />
                  <span>WA: {SBE_CONTACT.whatsappDisplay}</span>
                </a>
                <a
                  href={SBE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-200 transition-colors hover:text-[#EAB308]"
                >
                  <Instagram className="h-4 w-4 text-[#EAB308]" />
                  <span>{SBE_CONTACT.instagramHandle}</span>
                </a>
                <a
                  href={SBE_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-200 transition-colors hover:text-[#EAB308]"
                >
                  <Facebook className="h-4 w-4 text-[#EAB308]" />
                  <span>{SBE_CONTACT.facebookName}</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Navigasi
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#beranda" className="hover:text-white">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#tentang" className="hover:text-white">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#layanan" className="hover:text-white">
                    Layanan &amp; Tarif
                  </a>
                </li>
                <li>
                  <a href="#cara-kirim" className="hover:text-white">
                    Cara Kirim &amp; Salin Alamat
                  </a>
                </li>
                <li>
                  <a href="#lacak" className="hover:text-white">
                    Lacak Resi
                  </a>
                </li>
              </ul>
            </div>

            {/* Services Summary */}
            <div className="md:col-span-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Tarif &amp; Moda Pengiriman
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#EAB308]" />
                  <span>Via Container &mdash; Rp 12.000/kg (12&ndash;14 Hari)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#EAB308]" />
                  <span>Via Kapal Pelni &mdash; Rp 19.000/kg (4&ndash;7 Hari)</span>
                </li>
                <li>Tanpa Minimum Berat Pengiriman</li>
                <li>Jastip Shopee, Tokopedia &amp; TikTok Shop</li>
              </ul>
            </div>
          </div>

          {/* Offices Row in Footer */}
          <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 text-xs text-slate-300 md:grid-cols-2">
            <div>
              <p className="font-bold text-white">
                <span className="text-[#EAB308]">Surabaya</span> &bull; Gudang Transit
              </p>
              <p className="mt-1 leading-relaxed">
                {SBE_ADDRESSES.surabaya.fullAddress}
              </p>
            </div>
            <div>
              <p className="font-bold text-white">
                <span className="text-[#EAB308]">Kota Ambon</span> &bull; Kantor Pengambilan
              </p>
              <p className="mt-1 leading-relaxed">
                {SBE_ADDRESSES.ambon.fullAddress}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {SBE_CONTACT.brandName}. All rights reserved.
            </p>
            <p>Jastip Belanjaan Marketplace &amp; Ekspedisi Surabaya &ndash; Ambon</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
