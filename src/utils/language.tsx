import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, SITE_CONTENT, type Lang } from "@/utils/i18n";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: SITE_CONTENT[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
