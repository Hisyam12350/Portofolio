import type { ArticleItem } from "@/types/portfolio";

export const articlesData: ArticleItem[] = [
  {
    slug: "atomic-seat-locking-ovation",
    categoryKey: "architecture",
    category: {
      id: "ARSITEKTUR",
      en: "ARCHITECTURE",
    },
    readTime: {
      id: "6 mnt baca",
      en: "6 min read",
    },
    publishedAt: {
      id: "14 Oktober 2026",
      en: "October 14, 2026",
    },
    datePublished: "2026-10-14",
    title: {
      id: "Atomic Seat Locking di Ovation: Menjaga Satu Kursi Tetap Satu Pemilik",
      en: "Atomic Seat Locking in Ovation: Keeping One Seat in One Owner's Hands",
    },
    excerpt: {
      id: "Bagaimana kunci kursi ber-TTL, trigger kuota, dan alur refund menjaga e-ticketing tetap konsisten saat banyak pembeli bersamaan.",
      en: "How TTL seat locks, quota triggers, and refund flows keep an e-ticketing system consistent under concurrent buyers.",
    },
    sections: [
      {
        heading: {
          id: "1. Masalahnya bukan di tombol, tapi di konkurensi",
          en: "1. The problem is concurrency, not the button",
        },
        paragraphs: [
          {
            id: "Saat war tiket, dua pembeli bisa memilih kursi yang sama sebelum salah satu transaksi selesai. Menonaktifkan tombol di antarmuka tidak cukup: permintaan tetap bisa masuk bersamaan dari aplikasi mobile dan backoffice. Karena itu aturan kepemilikan kursi saya taruh di database, bukan di UI.",
            en: "During a ticket drop, two buyers can pick the same seat before either transaction finishes. Disabling a button in the UI is not enough—requests still arrive concurrently from the mobile app and the backoffice. So the ownership rule lives in the database, not in the interface.",
          },
        ],
        codeSnippet: {
          language: "sql",
          code: `-- Satu UPDATE bersifat atomik: hanya satu pemenang per kursi.
UPDATE seats
SET locked_by = $1,
    locked_until = NOW() + INTERVAL '5 minutes'
WHERE id = $2
  AND status = 'available'
  AND (locked_until IS NULL OR locked_until < NOW())
RETURNING id;`,
        },
      },
      {
        heading: {
          id: "2. Kunci kedaluwarsa harus melepas dengan sendirinya",
          en: "2. Stale locks must release themselves",
        },
        paragraphs: [
          {
            id: "Jika pembeli meninggalkan halaman pembayaran, kunci tidak boleh mengunci kursi selamanya. Saya pakai batas waktu pada lock dan proses pembersihan berkala yang mengembalikan kursi ke status tersedia. Pendekatan ini lebih sederhana daripada mengandalkan permintaan klien yang bisa terputus.",
            en: "If a buyer abandons checkout, the lock must not hold the seat forever. I use an expiry timestamp plus a periodic cleanup that returns expired seats to available. This is simpler than relying on a client request that may never arrive.",
          },
          {
            id: "Kuota per kategori kursi juga dijaga di sisi database lewat trigger, supaya penjualan tidak bisa melewati batas walau banyak permintaan datang bersamaan.",
            en: "Quotas per seat category are enforced in the database with triggers, so sales cannot exceed the limit even when many requests arrive at once.",
          },
        ],
      },
      {
        heading: {
          id: "3. Pembayaran, refund, dan check-in",
          en: "3. Payment, refund, and check-in",
        },
        paragraphs: [
          {
            id: "Alur Midtrans Snap baru mengubah status kursi setelah notifikasi terverifikasi. Untuk refund, status kembali diperiksa sebelum kursi dilepas. Semua endpoint pembayaran dan gate scanner lewat lapisan BFF dengan cookie httpOnly dan RBAC empat peran, sehingga peran Scanner tidak bisa memanggil endpoint admin.",
            en: "The Midtrans Snap flow only finalizes a seat after a verified notification. For refunds, status is rechecked before the seat is released. Payment and gate-scanner endpoints go through a BFF with httpOnly cookies and four-role RBAC, so a Scanner cannot call admin endpoints.",
          },
        ],
        codeSnippet: {
          language: "ts",
          code: `// Pseudocode: validasi dulu, baru ubah status kursi.
if (!verifySignature(header, body)) return reject();
if (payload.transaction_status !== 'settlement') return ignore();

await db.transaction(async (tx) => {
  await tx.confirmLock(payload.order_id);   // klaim kursi
  await tx.markOrderPaid(payload.order_id); // tandai lunas
});`,
        },
      },
      {
        heading: {
          id: "4. Pelajaran yang saya bawa pulang",
          en: "4. What I took away",
        },
        paragraphs: [
          {
            id: "Kunci yang benar dimulai dari batasan data, bukan dari harapan bahwa pengguna akan mengikuti alur. Ekosistem tiga repositori—backoffice & QR scanner, mobile customer, dan REST API—juga memaksa saya menjaga kontrak API tetap konsisten agar ketiga klien tidak punya aturan yang berbeda.",
            en: "A correct lock starts with data constraints, not with the hope that users follow the flow. Maintaining three repositories—backoffice & QR scanner, customer mobile, and the REST API—also forced me to keep API contracts consistent so the three clients never disagree on the rules.",
          },
        ],
      },
    ],
  },
  {
    slug: "swr-recharts-dashboard-lapor",
    categoryKey: "frontend",
    category: {
      id: "FRONTEND",
      en: "FRONTEND",
    },
    readTime: {
      id: "5 mnt baca",
      en: "5 min read",
    },
    publishedAt: {
      id: "28 September 2026",
      en: "September 28, 2026",
    },
    datePublished: "2026-09-28",
    title: {
      id: "SWR dan Recharts di LAPOR: Dashboard yang Selalu Mengikuti Status Terbaru",
      en: "SWR and Recharts in LAPOR: A Dashboard That Follows the Latest Status",
    },
    excerpt: {
      id: "Satu REST API untuk web dan mobile, pembaruan status tanpa reload, dan grafik yang membantu admin membaca antrean laporan.",
      en: "One REST API for web and mobile, status updates without reloads, and charts that help admins read the report queue.",
    },
    sections: [
      {
        heading: {
          id: "1. Satu API untuk dua klien",
          en: "1. One API for two clients",
        },
        paragraphs: [
          {
            id: "LAPOR! punya dua klien: dashboard Next.js untuk admin dan aplikasi Expo/React Native untuk warga. Keduanya memakai REST API Express + MySQL yang sama. Bukti foto diunggah lewat multipart—Multer di server dan Image Picker di mobile—lalu disimpan sebagai bagian dari laporan.",
            en: "LAPOR! has two clients: a Next.js dashboard for admins and an Expo/React Native app for citizens. Both share one Express + MySQL REST API. Photo evidence is uploaded as multipart—Multer on the server, Image Picker on mobile—and stored with the report.",
          },
          {
            id: "Autentikasi JWT dengan tiga peran dipakai untuk memisahkan apa yang bisa dilihat warga, admin, dan superadmin. Pendekatan ini menyederhanakan dashboard karena satu endpoint bisa dipakai ulang dengan hak akses berbeda.",
            en: "JWT auth with three roles separates what citizens, admins, and superadmins can see. This keeps the dashboard simple because a single endpoint can be reused with different permissions.",
          },
        ],
      },
      {
        heading: {
          id: "2. SWR untuk status yang berubah terus",
          en: "2. SWR for constantly changing status",
        },
        paragraphs: [
          {
            id: "Status laporan berubah saat admin memverifikasi atau menanggapi. Alih-alih memuat ulang seluruh halaman, saya memakai SWR dengan revalidasi saat jendela kembali fokus, lalu memanggil mutate setelah mutasi berhasil. Daftar dan detail tetap konsisten tanpa menulis state global.",
            en: "Report status changes when an admin verifies or replies. Instead of reloading the whole page, I use SWR with revalidation on window focus and call mutate after a successful mutation. Lists and details stay in sync without a global store.",
          },
        ],
        codeSnippet: {
          language: "ts",
          code: `const { data, mutate } = useSWR(\`/api/reports/\${id}\`, fetcher, {
  revalidateOnFocus: true,
});

async function addComment(body: CommentPayload) {
  await fetch(\`/api/reports/\${id}/comments\`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  await mutate(); // ambil ulang detail + komentar terbaru
}`,
        },
      },
      {
        heading: {
          id: "3. Recharts untuk membaca antrean",
          en: "3. Recharts for reading the queue",
        },
        paragraphs: [
          {
            id: "Grafik di dashboard tidak dibuat untuk dekorasi. Saya hanya menampilkan jumlah laporan per status dan per kategori supaya admin bisa melihat antrean mana yang menumpuk. Datanya berasal dari endpoint yang sama dengan daftar laporan, jadi tidak ada angka yang dihitung dua kali dengan cara berbeda.",
            en: "Charts in the dashboard are not decoration. They only show counts by status and category so an admin can spot which queue is piling up. The data comes from the same endpoint as the report list, so no count is computed twice in different ways.",
          },
        ],
        codeSnippet: {
          language: "tsx",
          code: `const series = reports.reduce<Record<string, number>>((acc, r) => {
  acc[r.status] = (acc[r.status] ?? 0) + 1;
  return acc;
}, {});

<BarChart data={Object.entries(series).map(([status, total]) => ({
  status, total,
}))}>
  <Bar dataKey="total" fill="#4a7c59" />
</BarChart>`,
        },
      },
      {
        heading: {
          id: "4. Jebakan kecil yang sering terlewat",
          en: "4. Small traps that are easy to miss",
        },
        paragraphs: [
          {
            id: "Komentar berjenjang terlihat sederhana sampai Anda harus menyajikannya dari API yang sama untuk web dan mobile. Begitu juga batas ukuran upload foto: lebih baik ditolak di server dengan pesan yang jelas daripada gagal di tengah jalan di perangkat pengguna.",
            en: "Nested comments look simple until you have to serve them from one API for both web and mobile. The same goes for photo upload limits: it is better to reject them on the server with a clear message than fail midway on a user's device.",
          },
        ],
      },
    ],
  },
  {
    slug: "rcon-sinkronisasi-ganda-valoria-smp",
    categoryKey: "devops",
    category: {
      id: "PRODUKSI & INTEGRASI",
      en: "PRODUCTION & INTEGRATION",
    },
    readTime: {
      id: "5 mnt baca",
      en: "5 min read",
    },
    publishedAt: {
      id: "10 September 2026",
      en: "September 10, 2026",
    },
    datePublished: "2026-09-10",
    title: {
      id: "RCON dan Dua Database: Catatan Pemeliharaan Valoria SMP",
      en: "RCON and Two Databases: Maintenance Notes from Valoria SMP",
    },
    excerpt: {
      id: "Top-up yang langsung sampai ke server Minecraft, sinkronisasi rank lintas database, dan proteksi dasar di lingkungan produksi.",
      en: "Top-ups delivered straight to a Minecraft server, rank sync across two databases, and basic protection in a live environment.",
    },
    sections: [
      {
        heading: {
          id: "1. Dari pembayaran ke perintah server",
          en: "1. From payment to server command",
        },
        paragraphs: [
          {
            id: "Toko Valoria SMP menjual rank, points, dan item. Setelah notifikasi pembayaran diterima, sistem menerjemahkan item yang dibeli menjadi perintah RCON agar perubahan langsung terasa di server game. Beberapa notifikasi tidak membawa slug yang rapi, jadi saya menambahkan fallback parsing dari teks deskripsi transaksi.",
            en: "The Valoria SMP store sells ranks, points, and items. Once a payment notification arrives, the system translates the purchase into RCON commands so the change is immediately visible in-game. Some notifications do not carry a clean slug, so I added a fallback that parses the transaction description.",
          },
        ],
        codeSnippet: {
          language: "ts",
          code: `// Pseudocode: utamakan slug, jatuhkan ke parsing teks.
const command =
  resolveCommand(payload.item.slug) ??
  parseCommandFromDescription(payload.description);

if (command) await rcon.send(command);
else logger.warn('Unresolved top-up', payload.order_id);`,
        },
      },
      {
        heading: {
          id: "2. Dua database, satu versi rank tertinggi",
          en: "2. Two databases, one highest-rank truth",
        },
        paragraphs: [
          {
            id: "Data pemain tersebar di Supabase dan MariaDB/MySQL. Aturan yang saya jaga sederhana: sinkronisasi tidak boleh menurunkan rank yang sudah lebih tinggi. Dengan begitu, proses yang berjalan dua kali tidak merusak keadaan pemain.",
            en: "Player data lives in both Supabase and MariaDB/MySQL. The rule I keep is simple: sync must never lower a rank that is already higher. That way, a process that runs twice cannot damage a player's state.",
          },
        ],
        codeSnippet: {
          language: "sql",
          code: `-- Pseudocode: simpan hanya nilai rank tertinggi.
-- existing = rank di database tujuan, incoming = rank dari sumber.
UPDATE player_ranks
SET rank = GREATEST(rank, $1)
WHERE player_id = $2;`,
        },
      },
      {
        heading: {
          id: "3. Status server dan proteksi",
          en: "3. Server status and protection",
        },
        paragraphs: [
          {
            id: "Status server Java dan Bedrock diambil dari mcstatus.io supaya pengunjung tidak melihat angka yang sudah usang. Form publik dilindungi Cloudflare Turnstile, dan sesi admin diperbaiki agar tidak mudah hilang di tengah aktivitas. Kredensial RCON dan kunci proteksi tentu saja hanya ada di server, tidak pernah di bundle browser.",
            en: "Java and Bedrock server status comes from mcstatus.io so visitors do not see stale numbers. Public forms are protected with Cloudflare Turnstile, and admin sessions were fixed so they do not drop mid-task. RCON credentials and protection keys stay on the server, never in the browser bundle.",
          },
        ],
      },
      {
        heading: {
          id: "4. Pelajaran produksi",
          en: "4. Production lessons",
        },
        paragraphs: [
          {
            id: "Di lingkungan produksi, kesalahan kecil seperti notifikasi yang terduplikasi atau sesi yang kedaluwarsa jauh lebih terasa daripada di lokal. Karena itu saya mengutamakan idempotensi, pencatatan yang jelas, dan aturan yang bisa dijelaskan dalam satu kalimat daripada logika yang hanya dipahami penulisnya.",
            en: "In production, small issues like duplicated notifications or expired sessions are felt much more than locally. I prioritize idempotency, clear logs, and rules explainable in one sentence over logic only its author understands.",
          },
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articlesData.find((article) => article.slug === slug);
}
