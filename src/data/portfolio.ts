import type { PortfolioData } from "@/types/portfolio";

/**
 * Single Source of Truth untuk seluruh konten portofolio (Bilingual ID / EN).
 * Cukup edit file ini untuk mengganti profil, tentang, proyek, tech stack,
 * pengalaman, dan tautan dengan data aslimu.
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
    whatsappUrl: "https://wa.me/62895385714050",
    whatsappDisplay: "+62 895-3857-14050",
    available: true,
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
    principles: [
      {
        title: {
          id: "Struktur kode yang rapi",
          en: "Clean code structure",
        },
        description: {
          id: "Mudah dibaca, mudah dilanjutkan, dan tidak bergantung pada satu orang saja.",
          en: "Easy to read, easy to pick up, and never dependent on one person only.",
        },
      },
      {
        title: {
          id: "Antarmuka yang intuitif",
          en: "Intuitive interfaces",
        },
        description: {
          id: "Fungsi jelas, alur singkat, dan tidak menyulitkan orang yang memakainya.",
          en: "Clear functions, short flows, and no friction for the people using it.",
        },
      },
      {
        title: {
          id: "Terus bertumbuh",
          en: "Keep growing",
        },
        description: {
          id: "Setiap proyek jadi kesempatan untuk memperbaiki cara saya bekerja.",
          en: "Every project is a chance to improve the way I work.",
        },
      },
    ],
  },
  about: {
    paragraphs: [
      {
        id: "Saya adalah pelajar SMK Taruna Bhakti Depok jurusan Rekayasa Perangkat Lunak dengan minat di bidang pengembangan perangkat lunak, teknologi, dan artificial intelligence. Saya membangun aplikasi web, mobile, dan REST API menggunakan Next.js, Express.js, dan React Native, dengan fokus pada struktur kode yang rapi serta pengalaman pengguna yang nyaman.",
        en: "I am a vocational high school student at SMK Taruna Bhakti Depok, majoring in Software Engineering, with a strong interest in software development, technology, and artificial intelligence. I build web, mobile, and REST API applications with Next.js, Express.js, and React Native, focusing on clean code structure and a pleasant user experience.",
      },
      {
        id: "Saya nyaman bekerja secara mandiri maupun dalam tim, memiliki dasar pemrograman, pengelolaan basis data, dan pengembangan web. Saat ini saya sedang menjalani praktik kerja industri di bidang pengembangan aplikasi mobile, dan terbuka untuk kesempatan magang maupun posisi full-time junior.",
        en: "I am comfortable working independently or in a team, with foundational skills in programming, database management, and web development. I am currently completing an industry internship in mobile app development and am open to internship and junior full-time opportunities.",
      },
    ],
    education: {
      id: "SMK Taruna Bhakti Depok · Rekayasa Perangkat Lunak",
      en: "SMK Taruna Bhakti Depok · Software Engineering",
    },
    focus: {
      id: "Web, mobile & REST API · Next.js, Express.js, React Native",
      en: "Web, mobile & REST API · Next.js, Express.js, React Native",
    },
  },
  projects: [
    {
      id: "ovation",
      number: "01",
      category: {
        id: "E-TICKETING · WEB, MOBILE & API",
        en: "E-TICKETING · WEB, MOBILE & API",
      },
      role: {
        id: "Peran: Solo Full-Stack (Proyek UKK)",
        en: "Role: Solo Full-Stack (Academic Project)",
      },
      title: {
        id: "Ovation — Platform E-Ticketing Konser Terintegrasi",
        en: "Ovation — Integrated Concert E-Ticketing Platform",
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
      image: "/images/project-ovation.webp",
      imageAlt: {
        id: "Dashboard backoffice Ovation yang menampilkan peran Admin/SuperAdmin, status refund, dan menu Gate Check-In",
        en: "Ovation backoffice dashboard showing Admin/SuperAdmin roles, refund status, and Gate Check-In menu",
      },
      additionalImages: [
        {
          src: "/images/project-ovation-mobile.webp",
          alt: {
            id: "Aplikasi mobile customer Ovation dengan daftar konser di Bandung dan kartu promosi konser",
            en: "Ovation customer mobile app showing concerts in Bandung and a featured concert card",
          },
        },
      ],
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
      image: "/images/project-lapor.webp",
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
      image: "/images/project-valoria.webp",
      imageAlt: {
        id: "Beranda website Valoria SMP yang menampilkan status server online untuk edisi Java dan Bedrock",
        en: "Valoria SMP homepage showing online server status for Java and Bedrock editions",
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
        id: "Lif-Pas — Sistem Peminjaman Sarana Prasarana",
        en: "Lif-Pas — School Facilities & Equipment Lending System",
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
      image: "/images/project-lif-pas.webp",
      imageAlt: {
        id: "Beranda aplikasi Lif-Pas dengan katalog kategori sarana prasarana sekolah",
        en: "Lif-Pas home screen with school equipment categories",
      },
    },
  ],
  techStack: [
    {
      category: {
        id: "01 Bahasa Pemrograman",
        en: "01 Programming Languages",
      },
      items: [
        "TypeScript",
        "JavaScript",
        "SQL",
        { id: "Dart (Dasar)", en: "Dart (Basic)" },
      ],
    },
    {
      category: {
        id: "02 Frontend & Mobile",
        en: "02 Frontend & Mobile",
      },
      items: [
        "Next.js",
        "React",
        "React Native / Expo",
        "Tailwind CSS",
        { id: "Flutter (Dasar)", en: "Flutter (Basic)" },
      ],
    },
    {
      category: {
        id: "03 Backend & Database",
        en: "03 Backend & Database",
      },
      items: ["Node.js", "Express.js", "PostgreSQL", "MySQL", "Redis"],
    },
    {
      category: {
        id: "04 Tools & Cloud",
        en: "04 Tools & Cloud",
      },
      items: ["Git & GitHub", "Vercel", "Supabase", "Postman", "VS Code"],
    },
  ],
  experiences: [
    {
      id: "abhimantra-pkl",
      title: {
        id: "Frontend Mobile Developer (PKL)",
        en: "Frontend Mobile Developer (Intern)",
      },
      organization: "Abhimantra Sistem Solusindo",
      period: {
        id: "2026 – 2027 · Sedang Berjalan",
        en: "2026 – 2027 · Ongoing",
      },
      highlight: true,
      bullets: [
        {
          id: "Membangun komponen antarmuka (UI) aplikasi mobile menggunakan Flutter dan Dart sesuai rancangan desain serta tata letak responsif.",
          en: "Built mobile application UI components using Flutter and Dart aligned with design specifications and responsive layouts.",
        },
        {
          id: "Melakukan slicing desain ke kode yang terstruktur serta mengintegrasikan endpoint REST API backend untuk alur data dan interaksi pengguna.",
          en: "Translated UI designs into structured code and integrated backend REST API endpoints for live data flows and user interactions.",
        },
        {
          id: "Berkolaborasi dengan tim developer dalam pengujian antarmuka, perbaikan bug tampilan, dan menjaga konsistensi komponen aplikasi.",
          en: "Collaborated with the engineering team on UI testing, visual bug fixes, and maintaining component consistency across screens.",
        },
      ],
    },
    {
      id: "valoria-smp-maintainer",
      title: {
        id: "Full-Stack Maintainer — Valoria SMP (Proyek Komunitas)",
        en: "Full-Stack Maintainer — Valoria SMP (Community Project)",
      },
      organization: "Valoria SMP (valoriasmp.com)",
      period: {
        id: "Mei 2026 – Juli 2026",
        en: "May 2026 – July 2026",
      },
      bullets: [
        {
          id: "Menyempurnakan eksekusi otomatis top-up points dan money ke server Minecraft melalui RCON dengan fallback slug parsing saat notifikasi pembayaran diterima.",
          en: "Hardened automated Minecraft RCON execution for points and money top-ups with fallback slug parsing on incoming payment notifications.",
        },
        {
          id: "Menjaga konsistensi sinkronisasi rank tertinggi pemain lintas database Supabase dan MariaDB/MySQL serta memigrasi pengecekan status server Java & Bedrock ke mcstatus.io.",
          en: "Preserved highest player rank consistency across Supabase and MariaDB/MySQL sync while migrating Java & Bedrock server status checks to mcstatus.io.",
        },
        {
          id: "Menangani perbaikan sesi login admin, stabilitas dashboard pemain, serta integrasi proteksi anti-bot Cloudflare Turnstile di lingkungan produksi.",
          en: "Resolved admin login session issues, improved player dashboard stability, and configured Cloudflare Turnstile bot protection in production.",
        },
      ],
    },
    {
      id: "ukk-ovation",
      title: {
        id: "Solo Full-Stack Developer — Ovation (Proyek UKK)",
        en: "Solo Full-Stack Developer — Ovation (Academic Project)",
      },
      organization: "SMK Taruna Bhakti Depok · UKK Rekayasa Perangkat Lunak",
      period: {
        id: "Oktober – Desember 2026",
        en: "October – December 2026",
      },
      bullets: [
        {
          id: "Merancang dan membangun ekosistem e-ticketing konser lintas 3 repositori: Web Backoffice & Gate QR Scanner (Next.js), Aplikasi Mobile Customer (React Native/Expo), dan REST API (Express.js).",
          en: "Designed and built a 3-repository concert e-ticketing ecosystem covering a Next.js Backoffice & Gate QR Scanner, React Native/Expo customer app, and Express.js REST API.",
        },
        {
          id: "Mengimplementasikan atomic seat locking dengan auto-release lock kadaluwarsa di PostgreSQL/Supabase, rate-limiting Redis, serta pembayaran Midtrans Snap dan alur refund.",
          en: "Implemented atomic seat locking with stale-lock auto-release in PostgreSQL/Supabase, Redis rate limiting, and Midtrans Snap payment with refund flows.",
        },
        {
          id: "Menerapkan pola BFF dengan cookie JWT httpOnly, otorisasi RBAC 4 peran (SuperAdmin, Admin, Scanner, Customer), dan pemindaian E-Ticket QR Code real-time.",
          en: "Built a BFF auth pattern with httpOnly JWT cookies, 4-role RBAC (SuperAdmin, Admin, Scanner, Customer), and real-time QR Code e-ticket validation.",
        },
      ],
    },
    {
      id: "blockchain-ai-intro",
      title: {
        id: "Pengenalan Blockchain & Machine Learning",
        en: "Introduction to Blockchain & Machine Learning",
      },
      organization: "SMK Taruna Bhakti Depok",
      period: {
        id: "April 2026",
        en: "April 2026",
      },
      bullets: [
        {
          id: "Pengenalan tentang Blockchain dan Machine Learning.",
          en: "Introduction to blockchain and machine learning.",
        },
      ],
    },
  ],
  ui: {
    nav: {
      about: { id: "Tentang", en: "About" },
      projects: { id: "Proyek", en: "Projects" },
      skills: { id: "Keahlian", en: "Skills" },
      experience: { id: "Pengalaman", en: "Experience" },
      writing: { id: "Tulisan", en: "Writing" },
      contact: { id: "Kontak", en: "Contact" },
    },
    statusAvailable: { id: "Tersedia", en: "Available" },
    availabilityDetail: {
      id: "Menerima magang & posisi full-time junior",
      en: "Open to internships & junior full-time roles",
    },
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
    articlesPageDescription: {
      id: "Catatan teknis seputar arsitektur, frontend, dan praktik produksi dari proyek yang saya bangun.",
      en: "Technical notes on architecture, frontend, and production practices from projects I have built.",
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
    errorPageTitle: { id: "Terjadi Kesalahan", en: "Something Went Wrong" },
    errorEyebrow: { id: "TERJADI KESALAHAN", en: "SOMETHING WENT WRONG" },
    errorTitle: {
      id: "Terjadi kesalahan tak terduga.",
      en: "An unexpected error occurred.",
    },
    errorDesc: {
      id: "Halaman ini mengalami masalah saat dimuat. Silakan coba lagi atau kembali ke beranda.",
      en: "This page ran into a problem while loading. Please try again or head back home.",
    },
    errorRetry: { id: "Coba Lagi", en: "Try Again" },
    errorBackHome: { id: "Kembali ke Beranda", en: "Back to Home" },
    loadingLabel: { id: "Memuat halaman…", en: "Loading page…" },
    heroCtaProjects: { id: "Lihat Proyek", en: "View Projects" },
    heroCtaContact: { id: "Kontak", en: "Contact" },
    heroRoleLabel: { id: "PERAN & FOKUS", en: "ROLE & FOCUS" },
    heroMetricsLabel: { id: "LATAR & KOMITMEN", en: "BACKGROUND & COMMITMENT" },
    heroLinksLabel: { id: "TAUTAN & SOSIAL", en: "LINKS & SOCIALS" },
    heroPrinciplesLabel: {
      id: "CARA SAYA BEKERJA",
      en: "HOW I WORK",
    },
    sections: {
      aboutEyebrow: {
        id: "01 / TENTANG SAYA",
        en: "01 / ABOUT ME",
      },
      aboutTitle: {
        id: "Sedikit tentang saya",
        en: "A little about me",
      },
      aboutLocation: { id: "Lokasi", en: "Location" },
      aboutEducation: { id: "Pendidikan", en: "Education" },
      aboutFocus: { id: "Fokus", en: "Focus" },
      aboutAvailability: { id: "Ketersediaan", en: "Availability" },
      aboutContact: { id: "Hubungi langsung", en: "Get in touch" },
      projectsEyebrow: {
        id: "02 / STUDI KASUS TERPILIH",
        en: "02 / SELECTED CASE STUDIES",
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
      skillsEyebrow: { id: "03 / KEAHLIAN TEKNIS", en: "03 / TECHNICAL SKILLS" },
      skillsTitle: { id: "Tech Stack & Perkakas", en: "Tech Stack & Tooling" },
      experienceEyebrow: { id: "04 / REKAM JEJAK", en: "04 / TRACK RECORD" },
      experienceTitle: {
        id: "Pengalaman & Kontribusi",
        en: "Experience & Contributions",
      },
      experienceDesc: {
        id: "Pengalaman yang sedang berjalan: praktik kerja industri pengembangan aplikasi mobile, pengembangan proyek komunitas, proyek akademik UKK, serta dasar blockchain dan machine learning.",
        en: "Ongoing and academic experience: mobile development internship, community project work, a vocational competency (UKK) project, and fundamentals of blockchain and machine learning.",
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
      copyFailed: { id: "Gagal menyalin", en: "Copy failed" },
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
