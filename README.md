# Portofolio — Muhammad Hisyam Alif

Website portofolio Full-Stack Developer milik **Muhammad Hisyam Alif** (Depok), dibangun menggunakan **Next.js 15 (App Router)**, **TypeScript**, dan **Tailwind CSS v4** dengan sistem desain **Terra (*"Rooted Warmth"*)** serta tipografi **Merriweather Sans + Geist + IBM Plex Mono**.

## Proyek Pilihan yang Ditampilkan

1. **Ovation — Platform E-Ticketing Konser Terintegrasi** (`Next.js`, `React Native`, `Express.js`, `PostgreSQL`, `Redis`, `Midtrans`) — ekosistem 3 repositori (Backoffice & Gate QR Scanner, Mobile Customer, REST API) dengan *atomic seat locking* dan RBAC 4 peran.
2. **LAPOR! — Sistem Pelaporan Pengaduan Masyarakat** (`Next.js`, `React Native`, `Express.js`, `MySQL`, `SWR`, `Recharts`) — platform pengaduan publik multiplatform dengan upload bukti foto, komentar berjenjang, dan dashboard analitik.
3. **Valoria SMP — Web Top-Up & Komunitas Server Minecraft** (`Next.js`, `TypeScript`, `Supabase`, `MySQL`, `Minecraft RCON`, `Tailwind CSS`) — toko top-up produksi aktif ([valoriasmp.com](https://www.valoriasmp.com/)) dengan auto-delivery RCON dan sinkronisasi dual-database.
4. **Lif-Pas — Sistem Peminjaman Sarana Prasarana** (`Next.js`, `TypeScript`, `NextAuth`, `MySQL`, `Server Actions`, `Tailwind CSS`) — digitalisasi inventaris sekolah dengan validasi stok otomatis dan alur persetujuan 4 status.

## Fitur Utama

- **Desain Editorial Magazine (Terra):** Palet warna hangat (`#faf6f0`, `#4a7c59`, `#705c30`), tata letak studi kasus zig-zag responsif, dan matriks tech stack terkurasi tanpa skill bar persentase.
- **Bilingual (`ID | EN`):** Toggle bahasa di navbar dengan penyimpanan cookie (1 tahun) yang dibaca server saat render — bahasa yang benar ter-render sejak HTML pertama tanpa *flash* konten saat reload, plus sinkronisasi `document.title`, serta dukungan multi-repo & optional Live Demo pada kartu proyek.
- **Blog Teknis Lokal:** Rute `/tulisan` (dengan filter kategori) dan `/tulisan/[slug]` menggunakan *Static Site Generation* (`dynamicParams = false`), ditambah halaman 404 kustom bergaya Terra.
- **Form Kontak API (`POST /api/contact`):** Validasi server-side bilingual, sanitasi header, batas payload 16 KB, *honeypot* anti-spam, *rate-limiting* per IP. Pesan hanya dikirim jika `FORMSPREE_ENDPOINT` (atau kredensial Resend) diisi; tanpa itu form menampilkan pesan "belum terhubung" dan tidak berpura-pura sukses.
- **Kualitas Teknis & SEO:** Header keamanan HTTP (`nosniff`, `SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`), favicon SVG & ICO, `/robots.txt`, `/sitemap.xml`, error boundary & skeleton loading bergaya Terra, dukungan `prefers-reduced-motion`, dan aksesibilitas *skip-to-content*.
- **Tes & CI:** 16 unit test Vitest untuk API kontak (validasi, honeypot, rate limiting, pemilihan provider email) plus GitHub Actions yang menjalankan typecheck, lint, test, dan build otomatis di tiap push/PR ke `main`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Pengelolaan Konten

- **Profil, Proyek, Tech Stack, Pengalaman & Kontak:** `src/data/portfolio.ts`
- **Artikel Teknis:** `src/data/articles.ts`
- **File CV PDF:** `public/cv.pdf`
- **Aset Gambar:** `public/images/` — screenshot proyek disimpan sebagai **WebP** (kualitas ±82) agar ringan di produksi. Screenshot baru dikonversi dulu sebelum di-commit, misalnya: `sharp(input.png).webp({ quality: 82 }).toFile("public/images/nama.webp")`; `next/image` kemudian mengoptimalkannya lagi saat runtime.
- **Konfigurasi Produksi:** salin `.env.example` menjadi `.env.local` dan isi `FORMSPREE_ENDPOINT` agar form kontak benar-benar mengirim pesan. `NEXT_PUBLIC_SITE_URL` opsional—jika kosong, Vercel memakai `VERCEL_URL` otomatis; isi dengan domain permanen setelah tersedia.

## Deploy ke Vercel

1. Repo sudah di GitHub — setiap push/PR ke `main` otomatis diverifikasi CI (typecheck, lint, test, build).
2. Import repo ini ke [Vercel](https://vercel.com); framework terdeteksi otomatis sebagai Next.js.
3. **Wajib:** tambahkan environment variables di **Settings → Environment Variables**:
   - `FORMSPREE_ENDPOINT` — `.env.local` masuk `.gitignore` sehingga **tidak ikut ter-deploy**; tanpa variabel ini form kontak produksi menampilkan pesan "belum terhubung".
   - `NEXT_PUBLIC_SITE_URL` — isi setelah domain kustom tersedia (mis. `https://domain-anda.com`) agar sitemap, canonical, dan OG image memakai URL yang stabil.
4. Setelah deploy, verifikasi cepat: kirim tes form kontak (cek inbox Formspree), toggle ID/EN lalu reload (bahasa harus bertahan tanpa flash), dan pastikan seluruh screenshot proyek tampil.

## Verifikasi & Build Produksi

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```
