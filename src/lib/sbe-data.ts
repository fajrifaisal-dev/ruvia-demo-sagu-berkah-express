export type ShippingModeId = "container" | "pelni";

export interface ShippingService {
  id: ShippingModeId;
  name: string;
  shortName: string;
  pricePerKg: number;
  estimateDays: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export type TrackingStepStatus = "completed" | "current" | "pending";

export interface TrackingEvent {
  title: string;
  location: string;
  timestamp: string;
  note: string;
  status: TrackingStepStatus;
}

export interface TrackingPackage {
  resi: string;
  recipientName: string;
  origin: string;
  destination: string;
  mode: ShippingModeId;
  modeLabel: string;
  weightKg: number;
  totalCost: number;
  statusLabel: string;
  statusTone: "success" | "info" | "warning";
  estimatedArrival: string;
  itemSummary: string;
  events: TrackingEvent[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SBE_CONTACT = {
  brandName: "Sagu Berkah Express",
  shortName: "SBE",
  tagline: "Jastip Belanjaan Marketplace & Ekspedisi Surabaya – Kota Ambon",
  whatsappDisplay: "0853-3713-0368",
  whatsappRaw: "085337130368",
  whatsappIntl: "6285337130368",
  whatsappUrl: "https://wa.me/6285337130368",
  instagramHandle: "@saguberkahexpress",
  instagramUrl: "https://instagram.com/saguberkahexpress",
  facebookName: "Sagu Berkah Express",
  facebookUrl: "https://www.facebook.com/search/top?q=Sagu%20Berkah%20Express",
};

export const SBE_ADDRESSES = {
  surabaya: {
    label: "Gudang Transit Surabaya",
    recipientOrg: "Dapur Fizzul Surabaya",
    street: "Jl. Karangmenjangan No. 15, Mojo, Gubeng",
    cityProvince: "Kota Surabaya, Jawa Timur 60285",
    fullAddress:
      "Dapur Fizzul Surabaya, Jl. Karangmenjangan No. 15, Mojo, Gubeng, Kota Surabaya, Jawa Timur 60285",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Karangmenjangan+No.+15+Mojo+Gubeng+Surabaya+60285",
    note: "Khusus penerimaan paket belanjaan marketplace & titipan. Tidak menerima paket COD.",
  },
  ambon: {
    label: "Kantor Pengambilan Ambon",
    recipientOrg: "Sagu Berkah Express",
    street: "Jalan Ksatria, Batu Merah Dalam, RT 02, Kelurahan Amantelu",
    cityProvince: "Kecamatan Sirimau, Kota Ambon, Provinsi Maluku",
    fullAddress:
      "Sagu Berkah Express, Jalan Ksatria, Batu Merah Dalam, RT 02, Kelurahan Amantelu, Kecamatan Sirimau, Kota Ambon, Provinsi Maluku",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jalan+Ksatria+Batu+Merah+Dalam+Amantelu+Sirimau+Kota+Ambon",
    note: "Pengambilan paket dilakukan setelah admin mengonfirmasi paket tiba & siap diambil.",
  },
};

export const SHIPPING_SERVICES: ShippingService[] = [
  {
    id: "container",
    name: "Via Container",
    shortName: "Container",
    pricePerKg: 12000,
    estimateDays: "12 – 14 Hari",
    badge: "Paling Hemat",
    tagline: "Cocok untuk belanjaan rutin, grosir & paket berat",
    description:
      "Pengiriman laut terjadwal menggunakan kontainer tertutup yang aman dan ekonomis langsung menuju Kota Ambon.",
    highlights: [
      "Rp 12.000 / kg — Tanpa minimum berat",
      "Estimasi tiba 12 – 14 hari kerja",
      "Aman untuk paket besar & belanjaan bulanan",
    ],
  },
  {
    id: "pelni",
    name: "Via Kapal Pelni",
    shortName: "Kapal Pelni",
    pricePerKg: 19000,
    estimateDays: "4 – 7 Hari",
    badge: "Lebih Cepat",
    tagline: "Ideal untuk belanjaan urgent & kebutuhan cepat sampai",
    description:
      "Pengiriman ekspres via kapal penumpang Pelni rute Surabaya – Ambon dengan waktu tempuh jauh lebih singkat.",
    highlights: [
      "Rp 19.000 / kg — Tanpa minimum berat",
      "Estimasi tiba 4 – 7 hari kerja",
      "Prioritas bongkar di Pelabuhan Ambon",
    ],
  },
];

export const SAMPLE_TRACKING_PACKAGES: TrackingPackage[] = [
  {
    resi: "SBE-2612-001",
    recipientName: "Rina Wattimena",
    origin: "Gudang Surabaya (Gubeng)",
    destination: "Kantor Ambon (Batu Merah Dalam)",
    mode: "container",
    modeLabel: "Via Container",
    weightKg: 4,
    totalCost: 48000,
    statusLabel: "Siap Diambil di Kantor Ambon",
    statusTone: "success",
    estimatedArrival: "Sudah Tiba — 16 Des 2026",
    itemSummary: "2 Koli Belanjaan Shopee (Pakaian & Perlengkapan Rumah)",
    events: [
      {
        title: "Paket Siap Diambil di Kantor Ambon",
        location: "Kantor SBE Ambon — Jl. Ksatria, Batu Merah Dalam",
        timestamp: "16 Des 2026, 14:20 WIT",
        note: "Paket sudah disortir dan siap diambil. Silakan tunjukkan nomor resi saat pengambilan.",
        status: "current",
      },
      {
        title: "Tiba di Pelabuhan Yos Sudarso Ambon",
        location: "Pelabuhan Ambon, Maluku",
        timestamp: "16 Des 2026, 08:15 WIT",
        note: "Proses bongkar muat kontainer dan pemindahan ke Kantor SBE Ambon.",
        status: "completed",
      },
      {
        title: "Berangkat via Kapal Container",
        location: "Pelabuhan Tanjung Perak, Surabaya",
        timestamp: "04 Des 2026, 19:00 WIB",
        note: "Paket masuk manifest kontainer batch Desember #01 rute Surabaya – Ambon.",
        status: "completed",
      },
      {
        title: "Diterima & Ditimbang di Gudang Surabaya",
        location: "Gudang Transit SBE — Jl. Karangmenjangan No. 15",
        timestamp: "02 Des 2026, 13:40 WIB",
        note: "Paket diterima dalam kondisi baik (berat aktual 4 kg, packing rapi).",
        status: "completed",
      },
    ],
  },
  {
    resi: "SBE-2612-002",
    recipientName: "Hendrik Latuconsina",
    origin: "Gudang Surabaya (Gubeng)",
    destination: "Kantor Ambon (Batu Merah Dalam)",
    mode: "pelni",
    modeLabel: "Via Kapal Pelni",
    weightKg: 2.5,
    totalCost: 47500,
    statusLabel: "Berangkat via Kapal Pelni",
    statusTone: "info",
    estimatedArrival: "Estimasi Tiba 19 Des 2026",
    itemSummary: "1 Koli Belanjaan Tokopedia (Sparepart & Aksesori)",
    events: [
      {
        title: "Siap Diambil di Kantor Ambon",
        location: "Kantor SBE Ambon — Jl. Ksatria, Batu Merah Dalam",
        timestamp: "Menunggu kedatangan kapal",
        note: "Admin akan menghubungi via WhatsApp segera setelah paket tiba di kantor.",
        status: "pending",
      },
      {
        title: "Dalam Pelayaran Menuju Kota Ambon",
        location: "Kapal Pelni Rute Surabaya – Ambon",
        timestamp: "15 Des 2026, 21:30 WIB",
        note: "Kapal sudah bertolak dari Pelabuhan Tanjung Perak menuju Ambon.",
        status: "current",
      },
      {
        title: "Konsolidasi & Serah Terima ke Kapal Pelni",
        location: "Pelabuhan Tanjung Perak, Surabaya",
        timestamp: "15 Des 2026, 15:10 WIB",
        note: "Paket lulus pengecekan packing double wrap dan masuk daftar muat Pelni.",
        status: "completed",
      },
      {
        title: "Diterima & Ditimbang di Gudang Surabaya",
        location: "Gudang Transit SBE — Jl. Karangmenjangan No. 15",
        timestamp: "14 Des 2026, 11:05 WIB",
        note: "Paket diterima dari kurir marketplace (berat aktual 2,5 kg).",
        status: "completed",
      },
    ],
  },
  {
    resi: "SBE-2612-003",
    recipientName: "Siti Rahmawati",
    origin: "Gudang Surabaya (Gubeng)",
    destination: "Kantor Ambon (Batu Merah Dalam)",
    mode: "container",
    modeLabel: "Via Container",
    weightKg: 1.5,
    totalCost: 18000,
    statusLabel: "Diterima di Gudang Surabaya",
    statusTone: "warning",
    estimatedArrival: "Menunggu Jadwal Kapal Terdekat",
    itemSummary: "1 Koli Belanjaan TikTok Shop (Skincare & Fashion)",
    events: [
      {
        title: "Siap Diambil di Kantor Ambon",
        location: "Kantor SBE Ambon — Jl. Ksatria, Batu Merah Dalam",
        timestamp: "Belum dijadwalkan",
        note: "Akan diupdate setelah kapal tiba di Pelabuhan Ambon.",
        status: "pending",
      },
      {
        title: "Proses Muat & Keberangkatan Kapal",
        location: "Pelabuhan Tanjung Perak, Surabaya",
        timestamp: "Menunggu jadwal keberangkatan",
        note: "Paket akan diberangkatkan pada jadwal kontainer terdekat.",
        status: "pending",
      },
      {
        title: "Diterima di Gudang Surabaya",
        location: "Gudang Transit SBE — Jl. Karangmenjangan No. 15",
        timestamp: "16 Des 2026, 16:45 WIB",
        note: "Paket telah diterima oleh tim gudang Surabaya, ditimbang (1,5 kg), dan didata.",
        status: "current",
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apakah benar tidak ada minimum berat pengiriman?",
    answer:
      "Benar! Di Sagu Berkah Express tidak ada minimum berat. Belanjaan kecil maupun besar tetap kami terima dengan tarif transparan Rp 12.000/kg via Container atau Rp 19.000/kg via Kapal Pelni.",
  },
  {
    question: "Apakah Gudang Surabaya menerima paket COD (Bayar di Tempat)?",
    answer:
      "Tidak. Kantor/Gudang Surabaya tidak menerima paket dengan metode pembayaran COD. Pastikan seluruh belanjaan marketplace Anda sudah dibayar lunas (non-COD) sebelum dikirim ke alamat gudang kami.",
  },
  {
    question: "Bagaimana format penulisan nama penerima di Shopee/Tokopedia/TikTok Shop?",
    answer:
      "Gunakan format: Nama Anda - SBE - 085337130368. Contoh: Budi Santoso - SBE - 085337130368. Anda bisa langsung menggunakan fitur Generator Alamat di halaman ini agar tidak salah ketik.",
  },
  {
    question: "Bagaimana jika saya mengirim barang pecah belah atau elektronik?",
    answer:
      "Untuk barang mudah pecah, cairan, atau elektronik, sangat disarankan meminta seller menambahkan packing kayu atau minimal double bubble wrap agar paket aman selama perjalanan laut Surabaya – Ambon.",
  },
  {
    question: "Kapan dan di mana saya bisa mengambil paket di Ambon?",
    answer:
      "Setelah paket tiba dan disortir di Kantor Ambon (Jalan Ksatria, Batu Merah Dalam, RT 02, Kel. Amantelu, Kec. Sirimau), admin SBE akan mengonfirmasi melalui WhatsApp agar Anda bisa langsung mengambil paket.",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function buildWhatsAppLink(message: string): string {
  return `${SBE_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function formatIdentityName(buyerName: string): string {
  const cleaned = buyerName.trim();
  return `${cleaned || "Nama Anda"} - SBE - ${SBE_CONTACT.whatsappRaw}`;
}
