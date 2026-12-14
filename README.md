# Portofolio — Muhammad Hisyam Alif

Website portofolio Full-Stack Developer milik **Muhammad Hisyam Alif** (Depok), dibangun menggunakan **Next.js 15 (App Router)**, **TypeScript**, dan **Tailwind CSS v4** dengan sistem desain **Terra (*"Rooted Warmth"*)** serta tipografi **Merriweather Sans + Geist + IBM Plex Mono**.

## Proyek Pilihan yang Ditampilkan

1. **Concertix — Platform E-Ticketing Konser Terintegrasi** (`Next.js`, `React Native`, `Express.js`, `PostgreSQL`, `Redis`, `Midtrans`) — ekosistem 3 repositori (Backoffice & Gate QR Scanner, Mobile Customer, REST API) dengan *atomic seat locking* dan RBAC 4 peran.
2. **LAPOR! — Sistem Pelaporan Pengaduan Masyarakat** (`Next.js`, `React Native`, `Express.js`, `MySQL`, `SWR`, `Recharts`) — platform pengaduan publik multiplatform dengan upload bukti foto, komentar berjenjang, dan dashboard analitik.
3. **Valoria SMP — Web Top-Up & Komunitas Server Minecraft** (`Next.js`, `TypeScript`, `Supabase`, `MySQL`, `Minecraft RCON`, `Tailwind CSS`) — toko top-up produksi aktif ([valoriasmp.com](https://www.valoriasmp.com/)) dengan auto-delivery RCON dan sinkronisasi dual-database.
4. **Sistem Peminjaman Sarana Prasarana Sekolah** (`Next.js`, `TypeScript`, `NextAuth`, `MySQL`, `Server Actions`, `Tailwind CSS`) — digitalisasi inventaris sekolah dengan validasi stok otomatis dan alur persetujuan 4 status.

## Fitur Utama

- **Desain Editorial Magazine (Terra):** Palet warna hangat (`#faf6f0`, `#4a7c59`, `#705c30`), tata letak studi kasus zig-zag responsif, dan matriks tech stack terkurasi tanpa skill bar persentase.
- **Bilingual (`ID | EN`):** Toggle bahasa di navbar dengan penyimpanan `localStorage`, sinkronisasi `document.title`, serta dukungan multi-repo & optional Live Demo pada kartu proyek.
- **Blog Teknis Lokal:** Rute `/tulisan` (dengan filter kategori) dan `/tulisan/[slug]` menggunakan *Static Site Generation* (`dynamicParams = false`), ditambah halaman 404 kustom bergaya Terra.
- **Form Kontak API (`POST /api/contact`):** Validasi server-side bilingual, sanitasi header, batas payload 16 KB, *honeypot* anti-spam, *rate-limiting* per IP, serta siap dihubungkan ke Resend atau Formspree via `.env.local`.
- **Kualitas Teknis & SEO:** Header keamanan HTTP (`nosniff`, `SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`), favicon SVG & ICO, `/robots.txt`, `/sitemap.xml`, dan aksesibilitas *skip-to-content*.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Pengelolaan Konten

- **Profil, Proyek, Tech Stack, Pengalaman, Sertifikasi & Kontak:** `src/data/portfolio.ts`
- **Artikel Teknis:** `src/data/articles.ts`
- **File CV PDF:** `public/cv.pdf`
- **Aset Gambar:** `public/images/`
- **Konfigurasi Produksi (Opsional):** salin `.env.example` menjadi `.env.local` lalu isi `NEXT_PUBLIC_SITE_URL` dan kredensial `RESEND_API_KEY` atau `FORMSPREE_ENDPOINT`.

## Verifikasi & Build Produksi

```bash
npm run typecheck
npm run lint
npm run build
```
