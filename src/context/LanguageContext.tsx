"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { Locale, LocalizedText } from "@/types/portfolio";
import {
  LANGUAGE_COOKIE,
  LANGUAGE_COOKIE_MAX_AGE_SECONDS,
} from "@/lib/language";

interface LanguageContextValue {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: (text: LocalizedText | string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

/**
 * Preferensi bahasa disimpan di cookie (bukan hanya localStorage) agar
 * server bisa merender bahasa yang benar sejak awal — tidak ada flash
 * konten saat reload. Cookie dibaca di RootLayout dan diteruskan
 * sebagai initialLang agar konsisten antara server dan klien.
 */
function writeLanguageCookie(lang: Locale) {
  try {
    document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=${LANGUAGE_COOKIE_MAX_AGE_SECONDS}; samesite=lax`;
  } catch {
    // Abaikan kegagalan akses cookie (env terbatas / mode privat)
  }
}

interface LanguageProviderProps {
  children: ReactNode;
  /** Bahasa hasil pembacaan cookie di server; default ID. */
  initialLang?: Locale;
}

export function LanguageProvider({
  children,
  initialLang = "id",
}: LanguageProviderProps) {
  const [lang, setLangState] = useState<Locale>(initialLang);

  const setLang = (nextLang: Locale) => {
    setLangState(nextLang);
    document.documentElement.lang = nextLang;
    writeLanguageCookie(nextLang);
  };

  const t = (text: LocalizedText | string): string => {
    if (typeof text === "string") return text;
    return text[lang];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}