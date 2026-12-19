import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Merriweather_Sans, Geist, IBM_Plex_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site-url";
import { LANGUAGE_COOKIE, resolveLocale } from "@/lib/language";
import "./globals.css";

const merriweatherSans = Merriweather_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-merriweather-sans",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();
const { profile } = portfolioData;
const pageTitle = `${profile.name} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: `%s — ${profile.name}`,
  },
  description: portfolioData.hero.subtitle.id,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: profile.name,
    title: pageTitle,
    description: portfolioData.hero.subtitle.id,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: portfolioData.hero.subtitle.id,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: profile.role,
  description: portfolioData.hero.subtitle.id,
  sameAs: [profile.githubUrl, profile.linkedinUrl],
  knowsAbout: portfolioData.techStack.flatMap((row) =>
    row.items.map((item) => (typeof item === "string" ? item : item.id))
  ),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Baca preferensi bahasa dari cookie agar server merender bahasa yang
  // benar sejak awal (tanpa flash konten saat reload).
  const cookieStore = await cookies();
  const initialLang = resolveLocale(
    cookieStore.get(LANGUAGE_COOKIE)?.value
  );

  return (
    <html
      lang={initialLang}
      className={`${merriweatherSans.variable} ${geistSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="bg-surface text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <LanguageProvider initialLang={initialLang}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
