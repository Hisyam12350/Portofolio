# Portofolio Programmer — Editorial Magazine (Terra)

Website portofolio programmer modern dibangun dengan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS v4**, mengadaptasi gaya visual **Terra (*"Rooted Warmth"*)** dan tipografi **Merriweather Sans + Geist + IBM Plex Mono**.

## Fitur Utama
- **Desain Editorial Magazine (Terra):** Palet hangat (`#faf6f0`, `#4a7c59`, `#705c30`) dengan tata letak zig-zag studi kasus, matriks tech stack tanpa persentase, timeline pengalaman, sertifikasi & pencapaian, testimoni, serta kontak.
- **100% Bilingual (`ID | EN`):** Toggle bahasa di navbar mengganti seluruh konten, label, dan placeholder form dengan penyimpanan `localStorage`.
- **Single Source of Truth:** Cukup ubah `src/data/portfolio.ts` dan `src/data/articles.ts` untuk mengganti seluruh konten dengan data asli Anda.
- **Blog Teknis Lokal:** Rute `/tulisan` (dengan filter kategori) dan `/tulisan/[slug]` dengan static generation.
- **Form Kontak API (`POST /api/contact`):** Validasi server-side + *honeypot* anti-spam, siap dihubungkan ke Resend atau Formspree melalui `.env.local`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Cara Mengganti dengan Data Asli Anda

1. **Profil, Proyek, Tech Stack, Pengalaman, Sertifikasi & Kontak:** edit `src/data/portfolio.ts`.
2. **Artikel Teknis:** edit `src/data/articles.ts`.
3. **File CV PDF:** timpa `public/cv.pdf` dengan file CV terbaru Anda.
4. **Gambar Hero & Proyek:** ganti gambar di `public/images/` (`hero-workspace.jpg`, `project-kasflow.jpg`, `project-tracksync.jpg`, `project-docubrief.jpg`).
5. **Email Produksi (Opsional):** salin `.env.example` menjadi `.env.local` lalu isi `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (atau `FORMSPREE_ENDPOINT`).

## Verifikasi & Build Produksi

```bash
npm run typecheck
npm run lint
npm run build
```
