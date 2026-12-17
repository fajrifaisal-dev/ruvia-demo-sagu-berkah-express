# Sagu Berkah Express (SBE) — Interactive Company Profile

Website company profile interaktif untuk **Sagu Berkah Express (SBE)** — layanan jastip belanjaan marketplace (Shopee, Tokopedia, TikTok Shop) dan ekspedisi laut rute **Surabaya → Kota Ambon (Maluku)** tanpa minimum berat.

---

## Fitur Utama

- **Hero Banner & Navigasi Bersih:** Tampilan korporat retail modern dengan identitas warna resmi SBE (*Deep Navy* `#0F2B5B` & *Sagu Gold* `#C99B32`) serta CTA langsung ke Generator Alamat Gudang & Kalkulator Ongkir.
- **Kalkulator Ongkir Real-Time:** Hitung estimasi biaya pengiriman secara instan tanpa minimum berat:
  - **Via Container:** `Rp 12.000 / kg` (Estimasi 12–14 Hari)
  - **Via Kapal Pelni:** `Rp 19.000 / kg` (Estimasi 4–7 Hari)
  - Dilengkapi tombol **Kirim via WhatsApp** dengan pesan estimasi terisi otomatis.
- **Lacak Paket (Modal Popup):** Dilengkapi 3 tombol resi simulasi 1-klik (`SBE-2612-001`, `SBE-2612-002`, `SBE-2612-003`) lengkap dengan detail paket dan linimasa perjalanan.
- **Panduan 3 Tahap & Generator 1-Klik Salin Alamat Gudang Surabaya:** Input nama pembeli yang otomatis menyusun format `Nama Anda - SBE - 085337130368` beserta alamat lengkap *Dapur Fizzul Surabaya (Jl. Karangmenjangan No. 15)*.
- **Direktori Kantor & Ketentuan Layanan:** Kartu lokasi resmi **Gudang Transit Surabaya (`SBY`)** dan **Kantor Pengambilan Ambon (`AMQ`)** lengkap dengan tombol salin alamat, Google Maps, serta catatan layanan *Non-COD* dan *Packing Kayu / Double Wrap*.
- **FAQ Interaktif & Floating WhatsApp:** Akses cepat ke Admin SBE (`0853-3713-0368`).

---

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** `Plus Jakarta Sans` (`next/font/google`)

---

## Struktur Proyek

```text
├── public/
│   └── images/
│       ├── hero-courier.jpg      # Banner hero kurir & paket melayang
│       ├── hero-maritime.jpg     # Foto operasional pickup & pelabuhan Ro-Ro/kontainer
│       ├── warehouse-ops.jpg     # Foto operasional gudang transit
│       └── logo-sbe.png          # Logo resmi Sagu Berkah Express
└── src/
    ├── app/
    │   ├── globals.css           # Konfigurasi Tailwind v4 & tema warna SBE
    │   ├── layout.tsx            # Root layout, font Plus Jakarta Sans & metadata SEO/OG
    │   └── page.tsx              # Halaman utama publik
    ├── components/
    │   ├── AddressGeneratorSection.tsx  # Panduan 3 tahap & generator 1-klik salin alamat
    │   ├── CopyTextButton.tsx           # Tombol salin teks reusable
    │   ├── FaqAccordion.tsx             # Accordion pertanyaan umum
    │   ├── FloatingWhatsApp.tsx         # Tombol floating WhatsApp admin
    │   ├── Navbar.tsx                   # Navigasi sticky responsif
    │   └── ShippingToolsWidget.tsx      # Widget 2 tab (Lacak Paket Modal & Kalkulator Ongkir)
    └── lib/
        └── sbe-data.ts           # Data resmi SBE, tarif, alamat, resi contoh & helper WA
```

---

## Menjalankan Secara Lokal

1. **Install dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser (atau gunakan port khusus dengan `npx next dev -p 30001`).

3. **Build produksi:**
   ```bash
   npm run build
   npm run start
   ```

---

## Deploy ke Vercel

Proyek ini 100% statis/frontend (tanpa kebutuhan setup database pada tahap demo) sehingga dapat langsung di-deploy ke **Vercel**:

1. Buka [Vercel Dashboard](https://vercel.com/new) dan impor repository GitHub ini.
2. Biarkan konfigurasi default Next.js (*Build Command:* `npm run build`).
3. *(Opsional)* Tambahkan environment variable `NEXT_PUBLIC_SITE_URL` sesuai domain produksi agar URL OpenGraph mengikuti domain aktif.
4. Klik **Deploy**.

---

## Informasi Operasional Sagu Berkah Express

- **WhatsApp Admin:** `0853-3713-0368`
- **Instagram:** `@saguberkahexpress`
- **Facebook:** `Sagu Berkah Express`
- **Gudang Transit Surabaya:** Dapur Fizzul Surabaya, Jl. Karangmenjangan No. 15, Mojo, Gubeng, Kota Surabaya, Jawa Timur 60285 *(Tidak menerima paket COD)*
- **Kantor Pengambilan Ambon:** Sagu Berkah Express, Jalan Ksatria, Batu Merah Dalam, RT 02, Kelurahan Amantelu, Kecamatan Sirimau, Kota Ambon, Provinsi Maluku
