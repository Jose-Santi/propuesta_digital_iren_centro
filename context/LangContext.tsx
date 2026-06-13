'use client';

import { createContext, useState, type ReactNode } from 'react';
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

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
