import type { PortfolioData } from "@/types/portfolio";

/**
 * Single Source of Truth untuk seluruh konten portofolio (Bilingual ID / EN).
 * Cukup edit file ini untuk mengganti profil, proyek, tech stack, pengalaman,
 * sertifikasi, testimoni, dan tautan dengan data aslimu.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: "Muhammad Hisyam Alif",
    role: "Full-Stack Developer",
    location: "Depok",
    email: "alifhisyam829@gmail.com",
    cvUrl: "/cv.pdf",
    cvFilename: "CV-Muhammad-Hisyam-Alif.pdf",
    githubUrl: "https://github.com/Hisyam12350",
    linkedinUrl: "https://www.linkedin.com/in/hisyam-alif-467215424/",
    available: true,
    heroImage: "/images/hero-workspace.jpg",
    heroImageAlt: {
      id: "Foto ruang kerja developer bernuansa kayu natural dan tanaman hijau dengan laptop",
      en: "Natural sunlit developer workspace with wooden desk, indoor plants, and laptop",
    },
  },
  hero: {
    eyebrow: {
      id: "MUHAMMAD HISYAM ALIF · FULL-STACK DEVELOPER · DEPOK",
      en: "MUHAMMAD HISYAM ALIF · FULL-STACK DEVELOPER · DEPOK",
    },
    headline: {
      id: "Membangun aplikasi web dan mobile yang cepat, fungsional, dan nyaman digunakan.",
      en: "Building web and mobile applications that are fast, functional, and pleasant to use.",
    },
    subtitle: {
      id: "Mengembangkan aplikasi web, mobile, dan REST API menggunakan Next.js, Express.js, dan React Native. Berfokus pada performa, struktur kode yang bersih, dan pengalaman pengguna yang intuitif.",
      en: "Developing web apps, mobile apps, and REST APIs with Next.js, Express.js, and React Native. Focused on performance, clean code structure, and intuitive user experience.",
    },
    focusSummary:
      "Full-Stack Developer · Next.js, Express.js, React Native",
    keyMetrics: {
      id: "Pelajar · Aktif Membangun Proyek · Bertumbuh Secara Konsisten",
      en: "Student · Active Project Builder · Continuous Self-Improvement",
    },
  },
  projects: [
    {
      id: "concertix",
      number: "01",
      category: {
        id: "E-TICKETING · WEB, MOBILE & API",
        en: "E-TICKETING · WEB, MOBILE & API",
      },
      role: {
        id: "Peran: Solo Full-Stack",
        en: "Role: Solo Full-Stack",
      },
      title: {
        id: "Concertix — Platform E-Ticketing Konser Terintegrasi",
        en: "Concertix — Integrated Concert E-Ticketing Platform",
      },
      problemAndGoal: {
        id: "Penjualan tiket konser berskala besar rentan terhadap double booking, overselling saat war tiket, proses refund yang lambat, serta antrean dan pemalsuan tiket di gate. Bertujuan menghadirkan ekosistem web, mobile, dan REST API yang menjaga akurasi kuota, mengotomatisasi transaksi, dan mempercepat validasi check-in.",
        en: "High-demand concert ticketing frequently suffers from double booking, overselling during ticket drops, slow refund flows, and gate bottlenecks or ticket forgery. Designed to unify web, mobile, and REST API layers with accurate quota control, automated transactions, and secure gate validation.",
      },
      challengeAndSolution: {
        id: "Menerapkan atomic seat locking dengan auto-release lock kadaluwarsa dan trigger kuota di PostgreSQL, integrasi pembayaran Midtrans Snap beserta refund, pola BFF cookie httpOnly (RBAC 4 peran) di Next.js, serta pemindaian E-Ticket QR Code real-time untuk check-in gate.",
        en: "Implemented atomic seat locking with stale-lock auto-release and quota triggers in PostgreSQL, Midtrans Snap checkout with refund automation, Next.js BFF httpOnly-cookie auth (4-role RBAC), and real-time QR Code e-ticket scanning at venue gates.",
      },
      impact: {
        id: "3 Platform Terintegrasi (Web, Mobile, API) · 4 Peran RBAC · Atomic Seat Locking",
        en: "3 Integrated Platforms (Web, Mobile, API) · 4-Role RBAC · Atomic Seat Locking",
      },
      impactIcon: "trending-up",
      stack: [
        "Next.js",
        "React Native",
        "Express.js",
        "PostgreSQL",
        "Redis",
        "Midtrans",
      ],
      repoLinks: [
        {
          label: { id: "Web Repo", en: "Web Repo" },
          url: "https://github.com/Hisyam12350/Sistem-web-Pemesanan-Tiket-Konser",
        },
        {
          label: { id: "Mobile Repo", en: "Mobile Repo" },
          url: "https://github.com/Hisyam12350/Mobile-Sistem-Pemesanan-Tiket-Konser",
        },
        {
          label: { id: "API Repo", en: "API Repo" },
          url: "https://github.com/Hisyam12350/API-Sistem-Pemesanan-Tiket-Konser",
        },
      ],
      demoNote: {
        id: "Ekosistem 3 repositori (Backoffice & QR Scanner, Mobile Customer, REST API) dengan dokumentasi README lengkap",
        en: "3-repository ecosystem (Backoffice & QR Scanner, Customer Mobile App, REST API) with complete README documentation",
      },
      image: "/images/project-kasflow.jpg",
      imageAlt: {
        id: "Pratinjau antarmuka platform e-ticketing konser Concertix",
        en: "Interface preview of Concertix concert e-ticketing platform",
      },
    },
    {
      id: "lapor",
      number: "02",
      category: {
        id: "LAYANAN PUBLIK · WEB, MOBILE & API",
        en: "CIVIC TECH · WEB, MOBILE & API",
      },
      role: {
        id: "Peran: Solo Full-Stack",
        en: "Role: Solo Full-Stack",
      },
      title: {
        id: "LAPOR! — Sistem Pelaporan Pengaduan Masyarakat",
        en: "LAPOR! — Public Complaint Reporting Platform",
      },
      problemAndGoal: {
        id: "Pengaduan masyarakat yang masih manual membuat laporan sulit dipantau, penanganan lambat, dan data tersebar sehingga rawan hilang. Bertujuan menyediakan platform web dan mobile terintegrasi agar warga dapat melapor beserta bukti foto secara cepat sekaligus memudahkan admin memverifikasi status secara transparan.",
        en: "Manual public complaint workflows make reports hard to track, slow down resolution, and leave records fragmented. Built to provide an integrated web and mobile platform where citizens can submit photo-backed reports effortlessly while admins verify and update statuses transparently.",
      },
      challengeAndSolution: {
        id: "Menyatukan alur Web (Next.js) dan Mobile (Expo/React Native) lewat satu REST API Express + MySQL, upload bukti foto multipart (Multer & Expo Image Picker), autentikasi JWT multi-role (User, Admin, SuperAdmin), komentar berjenjang, serta dashboard analitik dengan Recharts dan revalidasi data SWR.",
        en: "Unified Web (Next.js) and Mobile (Expo/React Native) clients over a single Express + MySQL REST API, with multipart photo uploads (Multer & Expo Image Picker), multi-role JWT auth (User, Admin, SuperAdmin), nested comment threads, and an analytics dashboard powered by Recharts and SWR.",
      },
      impact: {
        id: "Web, Mobile & REST API · 3 Peran RBAC · Pelacakan Status Real-Time",
        en: "Web, Mobile & REST API · 3-Role RBAC · Real-Time Status Tracking",
      },
      impactIcon: "zap",
      stack: [
        "Next.js",
        "React Native",
        "Express.js",
        "MySQL",
        "SWR",
        "Recharts",
      ],
      repoLinks: [
        {
          label: { id: "Web Repo", en: "Web Repo" },
          url: "https://github.com/Hisyam12350/Web-Pelaporan-Masyarakat",
        },
        {
          label: { id: "Mobile Repo", en: "Mobile Repo" },
          url: "https://github.com/Hisyam12350/Mobile-Pelaporan-Masyarakat",
        },
        {
          label: { id: "API Repo", en: "API Repo" },
          url: "https://github.com/Hisyam12350/API-AAS",
        },
      ],
      demoNote: {
        id: "Ekosistem 3 repositori (Web Dashboard, Mobile Pelaporan, REST API Express + MySQL)",
        en: "3-repository ecosystem (Web Dashboard, Mobile Reporting App, Express + MySQL REST API)",
      },
      image: "/images/project-tracksync.jpg",
      imageAlt: {
        id: "Pratinjau antarmuka sistem pelaporan pengaduan masyarakat LAPOR!",
        en: "Interface preview of LAPOR! public complaint reporting platform",
      },
    },
    {
      id: "valoria-smp",
      number: "03",
      category: {
        id: "GAMING STORE · PRODUKSI AKTIF",
        en: "GAMING STORE · LIVE PRODUCTION",
      },
      role: {
        id: "Peran: Full-Stack Developer · Pengembangan Lanjutan",
        en: "Role: Full-Stack Developer · Continuation",
      },
      title: {
        id: "Valoria SMP — Web Top-Up & Komunitas Server Minecraft",
        en: "Valoria SMP — Minecraft Server Top-Up & Community Web",
      },
      problemAndGoal: {
        id: "Komunitas server Minecraft Valoria SMP membutuhkan website top-up rank, points, dan item yang otomatis terhubung ke server game sekaligus stabil di produksi. Pengembangan lanjutan difokuskan pada penyempurnaan alur pengiriman top-up otomatis, keakuratan sinkronisasi data pemain, dan keandalan dashboard admin.",
        en: "The Valoria SMP Minecraft community needed a production-ready top-up store for ranks, points, and items connected directly to the live game server. Continuation work focused on reliable automated top-up delivery, consistent cross-database player sync, and admin dashboard stability.",
      },
      challengeAndSolution: {
        id: "Menangani eksekusi otomatis top-up points dan money ke server Minecraft via RCON dengan fallback slug parsing saat notifikasi pembayaran masuk, menjaga konsistensi rank tertinggi lintas Supabase dan MariaDB/MySQL, memigrasi status server ke mcstatus.io (Java & Bedrock), serta mengamankan form dengan Cloudflare Turnstile dan perbaikan sesi admin.",
        en: "Hardened automated Minecraft RCON execution for points and money top-ups with fallback slug parsing on payment callbacks, preserved highest player ranks across Supabase and MariaDB/MySQL sync, migrated live server status to mcstatus.io (Java & Bedrock), and fixed Cloudflare Turnstile integration and admin session handling.",
      },
      impact: {
        id: "Aktif di Produksi (valoriasmp.com) · Auto-Delivery RCON · Sinkronisasi Dual-DB",
        en: "Live in Production (valoriasmp.com) · RCON Auto-Delivery · Dual-DB Sync",
      },
      impactIcon: "gauge",
      stack: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "MySQL",
        "Minecraft RCON",
        "Tailwind CSS",
      ],
      liveUrl: "https://www.valoriasmp.com/",
      repoUrl: "https://github.com/Hisyam12350/Valoria-SMP",
      demoNote: {
        id: "Website produksi aktif untuk pemain Java & Bedrock (play.valoriasmp.my.id)",
        en: "Live production storefront for Java & Bedrock players (play.valoriasmp.my.id)",
      },
      image: "/images/project-docubrief.jpg",
      imageAlt: {
        id: "Pratinjau antarmuka website top-up dan komunitas server Minecraft Valoria SMP",
        en: "Interface preview of Valoria SMP Minecraft server top-up and community website",
      },
    },
    {
      id: "sarana-prasarana",
      number: "04",
      category: {
        id: "INVENTARIS SEKOLAH · FULL-STACK WEB",
        en: "SCHOOL INVENTORY · FULL-STACK WEB",
      },
      role: {
        id: "Peran: Solo Full-Stack",
        en: "Role: Solo Full-Stack",
      },
      title: {
        id: "Sistem Peminjaman Sarana Prasarana Sekolah",
        en: "School Facilities & Equipment Lending System",
      },
      problemAndGoal: {
        id: "Pencatatan peminjaman alat sekolah secara manual memicu benturan jadwal, informasi ketersediaan yang tidak akurat, birokrasi persetujuan yang lambat, serta risiko kehilangan akibat riwayat kondisi barang yang tidak terdokumentasi. Bertujuan mendigitalisasi proses reservasi, pemantauan ketersediaan real-time, dan pengembalian inventaris sekolah.",
        en: "Manual equipment tracking in schools causes scheduling conflicts, outdated availability info, slow paper-based approvals, and accountability gaps when items are damaged or misplaced. Built to digitize reservations, real-time stock visibility, and return tracking for school assets.",
      },
      challengeAndSolution: {
        id: "Merancang skema relasional MySQL (pinjam, detail_pinjam, allbarang) dengan validasi stok otomatis melalui Next.js Server Actions, autentikasi NextAuth + bcryptjs, serta dashboard petugas/sekretaris untuk mengelola alur 4 status peminjaman (Diproses, Disetujui, Ditolak, Selesai) secara transparan.",
        en: "Designed a relational MySQL schema (pinjam, detail_pinjam, allbarang) with automatic stock validation via Next.js Server Actions, NextAuth + bcryptjs authentication, and a dedicated staff dashboard managing a transparent 4-state borrowing workflow (Pending, Approved, Rejected, Completed).",
      },
      impact: {
        id: "Validasi Stok Otomatis · Alur 4 Status Transparan · Dashboard Petugas",
        en: "Automatic Stock Validation · 4-State Workflow · Staff Approval Dashboard",
      },
      impactIcon: "trending-up",
      stack: [
        "Next.js",
        "TypeScript",
        "NextAuth",
        "MySQL",
        "Server Actions",
        "Tailwind CSS",
      ],
      repoUrl: "https://github.com/Hisyam12350/SAS-XI",
      demoNote: {
        id: "Aplikasi full-stack Next.js + MySQL dilengkapi skema SQL dan dokumentasi alur peminjaman",
        en: "Full-stack Next.js + MySQL web app with SQL schema and borrowing workflow documentation",
      },
      image: "/images/project-kasflow.jpg",
      imageAlt: {
        id: "Pratinjau antarmuka sistem peminjaman sarana prasarana sekolah",
        en: "Interface preview of school facilities and equipment lending system",
      },
    },
  ],
  techStack: [
    {
      number: "01",
      category: {
        id: "01 Bahasa Pemrograman",
        en: "01 Programming Languages",
      },
      items: [
        "TypeScript",
        "JavaScript (ES2024)",
        "SQL",
        { id: "Go (Dasar)", en: "Go (Basic)" },
      ],
    },
    {
      number: "02",
      category: {
        id: "02 Frontend",
        en: "02 Frontend",
      },
      items: [
        "Next.js (App Router)",
        "React 19",
        "Tailwind CSS",
        "Radix UI",
        "Framer Motion",
      ],
    },
    {
      number: "03",
      category: {
        id: "03 Backend & Database",
        en: "03 Backend & Database",
      },
      items: ["Node.js", "NestJS", "PostgreSQL", "Prisma ORM", "Redis"],
    },
    {
      number: "04",
      category: {
        id: "04 DevOps & Testing",
        en: "04 DevOps & Testing",
      },
      items: [
        "Docker",
        "GitHub Actions",
        "Playwright",
        "Vitest",
        "Vercel / AWS",
      ],
    },
  ],
  experiences: [
    {
      id: "nusantara-digital",
      title: {
        id: "Senior Full-Stack Engineer",
        en: "Senior Full-Stack Engineer",
      },
      organization: "PT Nusantara Digital",
      period: {
        id: "2022 – Sekarang",
        en: "2022 – Present",
      },
      highlight: true,
      bullets: [
        {
          id: "Memimpin migrasi arsitektur monolitik ke Next.js App Router, menurunkan waktu muat halaman (LCP) sebesar 42%.",
          en: "Led the migration from a monolithic architecture to Next.js App Router, reducing page load time (LCP) by 42%.",
        },
        {
          id: "Merancang API gateway dan skema database PostgreSQL yang melayani lebih dari 150.000 permintaan harian dengan uptime 99.9%.",
          en: "Designed the API gateway and PostgreSQL database schema serving over 150,000 daily requests with 99.9% uptime.",
        },
        {
          id: "Membimbing 4 engineer junior melalui code review terstruktur dan standarisasi pengujian otomatis.",
          en: "Mentored 4 junior engineers through structured code reviews and automated testing standards.",
        },
      ],
    },
    {
      id: "studio-karya-web",
      title: {
        id: "Software Engineer",
        en: "Software Engineer",
      },
      organization: "Studio Karya Web",
      period: {
        id: "2020 – 2021",
        en: "2020 – 2021",
      },
      bullets: [
        {
          id: "Mengembangkan 8+ aplikasi web klien menggunakan React, Node.js, dan Tailwind CSS tepat waktu.",
          en: "Developed 8+ client web applications using React, Node.js, and Tailwind CSS on schedule.",
        },
        {
          id: "Mengintegrasikan payment gateway lokal (Midtrans & Xendit) dengan tingkat keberhasilan transaksi 99.4%.",
          en: "Integrated local payment gateways (Midtrans & Xendit) achieving a 99.4% transaction success rate.",
        },
      ],
    },
    {
      id: "next-auth-oss",
      title: {
        id: "Kontributor Open-Source",
        en: "Open-Source Contributor",
      },
      organization: "Next-Auth Ecosystem",
      period: {
        id: "2023 – Sekarang",
        en: "2023 – Present",
      },
      bullets: [
        {
          id: "Berkontribusi pada perbaikan dokumentasi dan tipe TypeScript untuk adapter database Prisma.",
          en: "Contributed documentation improvements and TypeScript types for the Prisma database adapter.",
        },
        {
          id: "Membantu menyelesaikan 10+ isu komunitas terkait sesi autentikasi di Edge Runtime.",
          en: "Helped resolve 10+ community issues related to authentication sessions in Edge Runtime.",
        },
      ],
    },
  ],
  achievements: [
    {
      id: "hackathon-fintech",
      eyebrow: {
        id: "HACKATHON · 2025",
        en: "HACKATHON · 2025",
      },
      title: {
        id: "Juara 1 Hackathon FinTech Nasional",
        en: "1st Place National FinTech Hackathon",
      },
      description: {
        id: "Membangun prototipe rekonsiliasi invoice UMKM real-time dalam 48 jam bersama tim 3 orang.",
        en: "Built a real-time MSME invoice reconciliation prototype in 48 hours with a 3-person team.",
      },
    },
    {
      id: "aws-certified",
      eyebrow: {
        id: "SERTIFIKASI · 2024",
        en: "CERTIFICATION · 2024",
      },
      title: {
        id: "AWS Certified Developer – Associate",
        en: "AWS Certified Developer – Associate",
      },
      description: {
        id: "Validasi arsitektur cloud, serverless, keamanan IAM, dan deployment produksi di AWS.",
        en: "Validated cloud architecture, serverless, IAM security, and production deployment skills on AWS.",
      },
    },
    {
      id: "jakartajs-speaker",
      eyebrow: {
        id: "KOMUNITAS · 2025",
        en: "COMMUNITY · 2025",
      },
      title: {
        id: "Pembicara JakartaJS Tech Meetup",
        en: "Speaker at JakartaJS Tech Meetup",
      },
      description: {
        id: "Membawakan sesi praktis optimasi query PostgreSQL dan pola arsitektur Next.js App Router.",
        en: "Delivered a practical session on PostgreSQL query optimization and Next.js App Router architecture patterns.",
      },
    },
  ],
  testimonial: {
    quote: {
      id: "“Raka memiliki ketenangan langka dalam menghadapi masalah teknis yang kompleks. Ia tidak hanya menulis kode yang bersih dan teruji, tetapi juga selalu memikirkan pengalaman pengguna akhir.”",
      en: "“Raka brings a rare calmness to complex technical challenges. He not only writes clean, well-tested code, but also consistently thinks about the end-user experience.”",
    },
    initials: "DM",
    author: "Dimas Mahendra",
    role: "Engineering Manager, PT Nusantara Digital",
  },
  ui: {
    nav: {
      projects: { id: "Proyek", en: "Projects" },
      skills: { id: "Keahlian", en: "Skills" },
      experience: { id: "Pengalaman", en: "Experience" },
      achievements: { id: "Pencapaian", en: "Achievements" },
      writing: { id: "Tulisan", en: "Writing" },
      contact: { id: "Kontak", en: "Contact" },
    },
    statusAvailable: { id: "Tersedia", en: "Available" },
    downloadCv: { id: "Download CV", en: "Download CV" },
    downloadCvPdf: { id: "Download CV (PDF)", en: "Download CV (PDF)" },
    openMenu: { id: "Buka menu", en: "Open menu" },
    closeMenu: { id: "Tutup menu", en: "Close menu" },
    primaryNavAria: { id: "Navigasi Utama", en: "Primary Navigation" },
    skipToContent: {
      id: "Langsung ke konten utama",
      en: "Skip to main content",
    },
    articlesPageTitle: {
      id: "Tulisan & Catatan Teknis",
      en: "Technical Writing & Notes",
    },
    notFoundPageTitle: {
      id: "Halaman Tidak Ditemukan",
      en: "Page Not Found",
    },
    notFoundEyebrow: {
      id: "404 / HALAMAN TIDAK DITEMUKAN",
      en: "404 / PAGE NOT FOUND",
    },
    notFoundTitle: {
      id: "Halaman yang Anda cari tidak tersedia.",
      en: "The page you are looking for is not available.",
    },
    notFoundDesc: {
      id: "Tautan mungkin sudah dipindahkan atau terdapat salah ketik pada alamat URL. Silakan kembali ke beranda atau jelajahi catatan teknis.",
      en: "The link may have been moved or there might be a typo in the URL. Feel free to return home or browse technical articles.",
    },
    notFoundBackHome: { id: "Kembali ke Beranda", en: "Back to Home" },
    notFoundViewArticles: { id: "Lihat Tulisan", en: "Browse Articles" },
    heroCtaProjects: { id: "Lihat Proyek", en: "View Projects" },
    heroCtaContact: { id: "Kontak", en: "Contact" },
    heroRoleLabel: { id: "PERAN & FOKUS", en: "ROLE & FOCUS" },
    heroMetricsLabel: { id: "LATAR & KOMITMEN", en: "BACKGROUND & COMMITMENT" },
    heroLinksLabel: { id: "TAUTAN & SOSIAL", en: "LINKS & SOCIALS" },
    sections: {
      projectsEyebrow: {
        id: "01 / STUDI KASUS TERPILIH",
        en: "01 / SELECTED CASE STUDIES",
      },
      projectsTitle: { id: "Proyek Pilihan", en: "Featured Projects" },
      projectsDesc: {
        id: "Pendekatan rekayasa yang berfokus pada keandalan sistem, kejelasan antarmuka, dan dampak bisnis yang terukur.",
        en: "An engineering approach focused on system reliability, interface clarity, and measurable business impact.",
      },
      problemGoalLabel: { id: "MASALAH & TUJUAN", en: "PROBLEM & GOAL" },
      challengeSolutionLabel: {
        id: "TANTANGAN & SOLUSI TEKNIS",
        en: "TECHNICAL CHALLENGE & SOLUTION",
      },
      liveDemo: { id: "Live Demo", en: "Live Demo" },
      githubRepo: { id: "GitHub Repo", en: "GitHub Repo" },
      skillsEyebrow: { id: "02 / KEAHLIAN TEKNIS", en: "02 / TECHNICAL SKILLS" },
      skillsTitle: { id: "Tech Stack & Perkakas", en: "Tech Stack & Tooling" },
      experienceEyebrow: { id: "03 / REKAM JEJAK", en: "03 / TRACK RECORD" },
      experienceTitle: {
        id: "Pengalaman & Kontribusi",
        en: "Experience & Contributions",
      },
      experienceDesc: {
        id: "Perjalanan membangun produk digital dari skala agensi hingga sistem produksi bertrafik tinggi, serta kontribusi aktif di ekosistem open-source.",
        en: "A journey of building digital products from agency scale to high-traffic production systems, alongside active open-source contributions.",
      },
      achievementsEyebrow: {
        id: "04 / SERTIFIKASI & PENCAPAIAN",
        en: "04 / CERTIFICATIONS & ACHIEVEMENTS",
      },
      achievementsTitle: {
        id: "Sertifikasi & Pencapaian",
        en: "Certifications & Achievements",
      },
      writingEyebrow: {
        id: "05 / TULISAN & CATATAN",
        en: "05 / WRITING & NOTES",
      },
      writingTitle: {
        id: "Catatan Teknis Terbaru",
        en: "Latest Technical Notes",
      },
      viewAllArticles: {
        id: "Lihat semua tulisan →",
        en: "View all articles →",
      },
      readArticle: { id: "Baca artikel", en: "Read article" },
      allCategories: { id: "Semua", en: "All" },
      backToHome: { id: "← Kembali ke Beranda", en: "← Back to Home" },
      backToWriting: {
        id: "← Kembali ke Daftar Tulisan",
        en: "← Back to All Articles",
      },
      contactEyebrow: { id: "06 / KOLABORASI", en: "06 / COLLABORATION" },
      contactTitle: {
        id: "Mari bangun sesuatu yang bermanfaat",
        en: "Let's build something meaningful",
      },
      copyEmail: { id: "Salin Email", en: "Copy Email" },
      copied: { id: "Tersalin!", en: "Copied!" },
      copyFailed: { id: "Salin manual", en: "Copy manually" },
      formName: { id: "Nama", en: "Name" },
      formNamePlaceholder: { id: "Nama lengkap Anda", en: "Your full name" },
      formEmail: { id: "Email", en: "Email" },
      formEmailPlaceholder: {
        id: "nama@perusahaan.com",
        en: "name@company.com",
      },
      formMessage: { id: "Pesan", en: "Message" },
      formMessagePlaceholder: {
        id: "Ceritakan singkat tentang proyek atau kebutuhan tim Anda...",
        en: "Tell me briefly about your project or team needs...",
      },
      formSubmit: { id: "Kirim Pesan", en: "Send Message" },
      formSending: { id: "Mengirim...", en: "Sending..." },
      formSuccess: {
        id: "Terima kasih! Pesan Anda berhasil dikirim.",
        en: "Thank you! Your message has been sent.",
      },
      formError: {
        id: "Gagal mengirim pesan. Pastikan seluruh kolom terisi dengan benar.",
        en: "Failed to send message. Please check all fields and try again.",
      },
      footerCopyright: {
        id: "© 2026 Muhammad Hisyam Alif. Hak cipta dilindungi.",
        en: "© 2026 Muhammad Hisyam Alif. All rights reserved.",
      },
      footerTop: { id: "Kembali ke atas ↑", en: "Back to top ↑" },
    },
  },
};
