# RELIC & ROW — Website E‑commerce (HTML + Tailwind)

Desain dipertahankan 1:1 dari mockup awal (warna, tipografi, marquee, kartu produk, dll).
Dipecah jadi 5 halaman + ditambah lebih banyak foto + tombol WhatsApp untuk pembelian,
sesuai permintaan. Ini murni HTML/CSS/JS statis (Tailwind via CDN) — tanpa build step —
supaya gampang dipakai sebagai referensi desain untuk klien, sebelum kamu implementasikan
ulang ke Next.js.

## Struktur folder

```
relic-row/
├── index.html              Beranda (hero, produk baru, kategori, brand, cerita, galeri)
├── shop.html                Belanja / katalog lengkap (filter kategori, brand, sort, cari)
├── product-detail.html      Detail produk (?slug=...), galeri foto, size, tombol beli WA
├── about.html                Cerita Kami (linimasa, prinsip, galeri proses)
├── contact.html              Kontak (form → WhatsApp, FAQ)
├── assets/
│   ├── css/
│   │   └── style.css        Semua styling khas brand (dipindah dari <style> asli)
│   ├── js/
│   │   ├── data.js          Data produk, kategori, brand, & config nomor WA
│   │   ├── layout.js        Header, footer, menu mobile, tombol WA melayang
│   │   ├── components.js    Kartu produk, slot foto, accordion
│   └── images/
│       ├── products/         Foto produk (kosong — lihat DAFTAR-FOTO.txt)
│       ├── hero/              Foto hero beranda
│       ├── about/              Foto studio, proses, lokasi
│       ├── gallery/            Foto galeri toko (instagram-style)
│       └── DAFTAR-FOTO.txt    Daftar lengkap nama file foto yang dibutuhkan
└── README.md
```

## 1. Ganti nomor WhatsApp

Buka `assets/js/data.js`, baris paling atas:

```js
const SITE_CONFIG = {
  waNumber: "6281234567890", // GANTI dengan nomor WA toko (format 62xxxxxxxxxx)
  ...
};
```

Semua tombol "Beli via WhatsApp", "Chat via WhatsApp", tombol melayang, dan form kontak
otomatis memakai nomor ini, lengkap dengan pesan yang sudah terisi nama produk & ukuran.

## 2. Memasukkan foto asli kamu

Semua foto **sengaja dikosongkan** — saat ini akan tampil kotak placeholder bermotif garis
dengan nama file yang dibutuhkan. Supaya foto langsung muncul tanpa mengedit kode:

1. Buka `assets/images/DAFTAR-FOTO.txt` — daftar lengkap nama file yang dipakai di semua halaman.
2. Simpan foto asli kamu dengan **nama file persis sama** seperti di daftar itu.
3. Taruh di folder yang sesuai (`products/`, `hero/`, `about/`, `gallery/`).
4. Refresh halaman — foto otomatis tampil menggantikan placeholder. Tidak perlu sentuh HTML/JS.

Format yang disarankan: `.jpg`, rasio foto produk 3:4 (cover) dan bebas untuk galeri.

## 3. Data produk

Semua produk, harga, kategori, brand, deskripsi, kondisi, bahan, dan ukuran ada di satu
tempat: `assets/js/data.js` → array `PRODUCTS`. Tambah/​ubah/​hapus item di array ini untuk
mengubah katalog di seluruh halaman (beranda, shop, detail produk, related products) —
tidak perlu edit di banyak file.

## 4. Kenapa masih ada custom CSS, bukan murni Tailwind utility?

Instruksinya "HTML + Tailwind", dan Tailwind dipakai untuk seluruh layout/grid/responsive
di halaman-halaman baru (shop grid, contact grid, product detail grid, dll — lihat class
`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4` dsb). Tapi elemen-elemen khas identitas
brand (marquee berjalan, kartu produk, hero split, tab brand, dsb) sengaja dipertahankan
sebagai komponen CSS sendiri di `style.css` — supaya desain benar-benar identik dengan
mockup awal, bukan hasil rekonstruksi ulang yang berisiko sedikit meleset. Warna & font
tetap didaftarkan sebagai token Tailwind (`bg-ink`, `text-rust`, `font-display`, dst) via
`tailwind.config` di setiap halaman, jadi tetap konsisten kalau kamu mau pakai utility
Tailwind langsung saat porting ke Next.js.

## 5. Rencana porting ke Next.js

Struktur ini sengaja dibuat modular supaya gampang dipetakan:

- `assets/js/data.js` → jadi `data/products.ts` (atau fetch dari CMS/DB)
- `assets/js/layout.js` → jadi komponen `<Header />` dan `<Footer />`
- `assets/js/components.js` → jadi komponen `<ProductCard />`, `<Accordion />`
- `style.css` → bisa langsung dipindah ke `globals.css`, atau diterjemahkan jadi
  Tailwind utility classes / `@apply` bertahap
- Tiap halaman `.html` → jadi route: `app/page.tsx`, `app/shop/page.tsx`,
  `app/product/[slug]/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`
- Slot foto (`imgFallback`) → diganti `next/image` dengan foto asli di folder `public/`

## 5 Halaman

1. **Beranda** (`index.html`) — hero, produk baru, kategori, brand, cerita singkat, galeri foto, newsletter
2. **Belanja** (`shop.html`) — katalog lengkap dengan filter kategori/brand, sort, pencarian
3. **Detail Produk** (`product-detail.html`) — galeri foto, pilih ukuran, tombol Beli via WhatsApp, produk serupa
4. **Cerita Kami** (`about.html`) — linimasa, prinsip kurasi, galeri proses/studio
5. **Kontak** (`contact.html`) — kontak langsung WA, form pemesanan cepat, FAQ

Semua halaman sudah responsif (mobile, tablet, desktop) dan punya tombol WhatsApp melayang
di kanan-bawah.
