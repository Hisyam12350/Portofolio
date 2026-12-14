import type { Metadata } from "next";
import { Merriweather_Sans, Geist, IBM_Plex_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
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

export const metadata: Metadata = {
  title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
  description: portfolioData.hero.subtitle.id,
  openGraph: {
    title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
    description: portfolioData.hero.subtitle.id,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${merriweatherSans.variable} ${geistSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="bg-surface text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
