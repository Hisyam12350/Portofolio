import type { Locale } from "@/types/portfolio";

/**
 * Nama cookie preferensi bahasa. Dibaca di RootLayout (server) dan
 * ditulis dari LanguageProvider (klien) agar bahasa konsisten antara
 * server dan klien tanpa flash konten saat reload.
 */
export const LANGUAGE_COOKIE = "portfolio-lang";

/** Masa berlaku cookie: 1 tahun. */
export const LANGUAGE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

export function resolveLocale(value: string | undefined): Locale {
  return value === "en" ? "en" : "id";
}