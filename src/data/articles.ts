import type { ArticleItem } from "@/types/portfolio";

export const articlesData: ArticleItem[] = [
  {
    slug: "optimasi-query-postgresql-tabel-jutaan-baris",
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
    title: {
      id: "Mengoptimalkan Query PostgreSQL untuk Tabel Jutaan Baris",
      en: "Optimizing PostgreSQL Queries for Million-Row Tables",
    },
    excerpt: {
      id: "Strategi indexing komposit dan analisis EXPLAIN ANALYZE untuk memangkas latensi API hingga 70%.",
      en: "Composite indexing strategies and EXPLAIN ANALYZE breakdowns to cut API latency by up to 70%.",
    },
    sections: [
      {
        heading: {
          id: "1. Mulai dari EXPLAIN (ANALYZE, BUFFERS)",
          en: "1. Start with EXPLAIN (ANALYZE, BUFFERS)",
        },
        paragraphs: [
          {
            id: "Sebelum menambahkan indeks secara acak, selalu ukur rencana eksekusi query terlebih dahulu. Fokus pada node Sequential Scan yang memindai ratusan ribu baris serta rasio shared hit vs read di buffer.",
            en: "Before adding indexes blindly, always inspect the query execution plan first. Look for Sequential Scans touching hundreds of thousands of rows and check the shared hit vs read buffer ratio.",
          },
        ],
        codeSnippet: {
          language: "sql",
          code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT id, status, total_amount, due_date
FROM invoices
WHERE tenant_id = $1 AND status = 'OVERDUE'
ORDER BY due_date DESC
LIMIT 25;`,
        },
      },
      {
        heading: {
          id: "2. Urutan Kolom pada Composite Index",
          en: "2. Column Ordering in Composite Indexes",
        },
        paragraphs: [
          {
            id: "Letakkan kolom dengan operator kesetaraan (=) terlebih dahulu (tenant_id, status), baru kemudian kolom pengurutan atau rentang (due_date DESC). Dengan pola ini PostgreSQL dapat langsung melakukan Index Scan tanpa tahap Sort terpisah.",
            en: "Place equality-filtered columns (=) first (tenant_id, status), followed by range or ordering columns (due_date DESC). This allows PostgreSQL to satisfy the query via a direct Index Scan without an extra Sort step.",
          },
        ],
        codeSnippet: {
          language: "sql",
          code: `CREATE INDEX CONCURRENTLY idx_invoices_tenant_status_due
ON invoices (tenant_id, status, due_date DESC);`,
        },
      },
      {
        heading: {
          id: "3. Hasil di Lingkungan Produksi",
          en: "3. Production Results",
        },
        paragraphs: [
          {
            id: "Pada tabel dengan 4,5 juta baris, perubahan satu indeks komposit ini memangkas waktu eksekusi p95 dari 890ms menjadi 18ms sekaligus menurunkan beban CPU database sebesar 45% saat jam sibuk.",
            en: "On a 4.5-million-row table, this single composite index reduced p95 execution time from 890ms down to 18ms while lowering database CPU load by 45% during peak hours.",
          },
        ],
      },
    ],
  },
  {
    slug: "state-management-react-server-components",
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
    title: {
      id: "Pola State Management Tenang di React Server Components",
      en: "Calm State Management Patterns in React Server Components",
    },
    excerpt: {
      id: "Kapan menggunakan URL search params, Server Actions, dan kapan tetap membutuhkan state klien.",
      en: "When to use URL search params, Server Actions, and when client-side state is still needed.",
    },
    sections: [
      {
        heading: {
          id: "1. Jadikan URL sebagai Sumber Kebenaran Filter",
          en: "1. Treat the URL as the Source of Truth for Filters",
        },
        paragraphs: [
          {
            id: "State seperti kata kunci pencarian, kategori, halaman paginasi, dan urutan tabel sebaiknya disimpan di URL search params. Selain mempermudah Server Component mengambil data langsung tanpa waterfall, tautan halaman juga langsung bisa dibagikan ke rekan tim.",
            en: "State like search queries, category filters, pagination, and sort order belong in URL search params. Beyond letting Server Components fetch data without client waterfalls, every filtered view becomes instantly shareable.",
          },
        ],
      },
      {
        heading: {
          id: "2. Batasi Client State untuk Interaksi Ephemeral",
          en: "2. Keep Client State for Ephemeral UI Interactions",
        },
        paragraphs: [
          {
            id: "Gunakan useState atau context ringan khusus untuk state antarmuka sesaat seperti drawer mobile, modal konfirmasi, status salin clipboard, atau preferensi bahasa.",
            en: "Reserve useState or lightweight React Context strictly for transient UI concerns like mobile drawers, confirmation modals, clipboard feedback, or language toggles.",
          },
        ],
        codeSnippet: {
          language: "tsx",
          code: `// Server Component membaca filter langsung dari URL
export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const projects = await getProjectsByCategory(category);
  return <ProjectGrid items={projects} />;
}`,
        },
      },
    ],
  },
  {
    slug: "zero-downtime-deployment-docker-github-actions",
    categoryKey: "devops",
    category: {
      id: "DEVOPS",
      en: "DEVOPS",
    },
    readTime: {
      id: "4 mnt baca",
      en: "4 min read",
    },
    publishedAt: {
      id: "10 September 2026",
      en: "September 10, 2026",
    },
    title: {
      id: "Zero-Downtime Deployment dengan Docker dan GitHub Actions",
      en: "Zero-Downtime Deployment with Docker and GitHub Actions",
    },
    excerpt: {
      id: "Panduan praktis membangun pipeline CI/CD sederhana namun tangguh untuk tim engineering kecil.",
      en: "A practical guide to building a simple yet resilient CI/CD pipeline for small engineering teams.",
    },
    sections: [
      {
        heading: {
          id: "1. Multi-Stage Dockerfile yang Ringan",
          en: "1. Lean Multi-Stage Dockerfile",
        },
        paragraphs: [
          {
            id: "Pisahkan tahap build dari runtime image agar ukuran container produksi tetap kecil, startup cepat, dan permukaan risiko keamanan jauh lebih minim.",
            en: "Separate the build stage from the runtime image so production containers stay small, start up quickly, and expose a much smaller security surface.",
          },
        ],
        codeSnippet: {
          language: "dockerfile",
          code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
CMD ["node", "server.js"]`,
        },
      },
      {
        heading: {
          id: "2. Health Check Sebelum Switch Traffic",
          en: "2. Health Checks Before Traffic Cutover",
        },
        paragraphs: [
          {
            id: "Pastikan reverse proxy (Caddy atau Nginx) hanya mengalihkan trafik setelah endpoint /api/health mengembalikan status 200 OK secara konsisten. Dengan begitu pengguna tidak pernah melihat halaman 502 saat rilis berlangsung.",
            en: "Configure your reverse proxy (Caddy or Nginx) to cut traffic over only after /api/health consistently returns 200 OK. That way users never see a 502 screen during deployments.",
          },
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articlesData.find((article) => article.slug === slug);
}
