"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Locale, TRANSLATIONS, TranslationDict } from "./translations";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationDict;
};

const STORAGE_KEY = "nerova_lang";

const LanguageContext = createContext<LanguageContextValue>({
  locale: "es",
  setLocale: () => {},
  t: TRANSLATIONS.es,
});

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") return "es";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en" || saved === "pt") return saved;
  } catch {
    // Ignore storage errors (private browsing, etc.)
  }
  const nav = (window.navigator.language || "").toLowerCase();
  if (nav.startsWith("pt")) return "pt";
  if (nav.startsWith("en")) return "en";
  return "es";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    setLocaleState(detectInitialLocale());
  }, []);

  useEffect(() => {
    const dict = TRANSLATIONS[locale];
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.title = dict.meta.title;
    }
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: TRANSLATIONS[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
