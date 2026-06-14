'use client';

import { useContext } from 'react';
import { LangContext } from '@/context/LangContext';
import { useI18n } from '@/lib/i18n';

export function LangToggle() {
  const { lang, setLang } = useContext(LangContext);
  const t = useI18n();

  return (
    <div aria-label={t.cambiarIdioma} className="flex items-center gap-1" role="group">
      <button
        className={`min-h-[44px] min-w-[44px] ${
          lang === 'es' ? 'rounded bg-secondary px-2 py-1 text-sm font-bold text-white' : 'px-2 py-1 text-sm text-white/70'
        }`}
        onClick={() => setLang('es')}
        type="button"
      >
        {t.langES}
      </button>
      <button
        className={`min-h-[44px] min-w-[44px] ${
          lang === 'qu' ? 'rounded bg-secondary px-2 py-1 text-sm font-bold text-white' : 'px-2 py-1 text-sm text-white/70'
        }`}
        onClick={() => setLang('qu')}
        type="button"
      >
        {t.langQU}
      </button>
    </div>
  );
}
