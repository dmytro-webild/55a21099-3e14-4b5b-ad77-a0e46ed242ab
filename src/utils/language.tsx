import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, SITE_CONTENT, type Lang } from "@/utils/i18n";

const STORAGE_KEY = "joaura-lang";

function readInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: SITE_CONTENT[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
