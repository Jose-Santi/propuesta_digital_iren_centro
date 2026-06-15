'use client';

import { createContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';

interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const LangContext = createContext<LangContextType>({
  lang: 'es',
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedLang = window.localStorage.getItem('rutairen-lang');
    if (storedLang === 'es' || storedLang === 'qu') {
      setLang(storedLang);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    window.localStorage.setItem('rutairen-lang', lang);
  }, [isLoaded, lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
