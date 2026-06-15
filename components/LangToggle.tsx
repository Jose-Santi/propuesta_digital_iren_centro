'use client';

import { useContext } from 'react';
import { LangContext } from '@/context/LangContext';
import { useI18n } from '@/lib/i18n';

interface LangToggleProps {
  variant?: 'light' | 'dark';
}

export function LangToggle({ variant = 'dark' }: LangToggleProps) {
  const { lang, setLang } = useContext(LangContext);
  const t = useI18n();
  const inactiveClass =
    variant === 'light'
      ? 'px-2 py-1 text-sm text-on-surface-variant transition-colors hover:text-primary'
      : 'px-2 py-1 text-sm text-white/70 transition-colors hover:text-white';

  return (
    <div aria-label={t.cambiarIdioma} className="flex items-center gap-1" role="group">
      <button
        className={`min-h-[44px] min-w-[44px] ${
          lang === 'es' ? 'rounded bg-secondary px-2 py-1 text-sm font-bold text-white' : inactiveClass
        }`}
        onClick={() => setLang('es')}
        type="button"
      >
        {t.langES}
      </button>
      <button
        className={`min-h-[44px] min-w-[44px] ${
          lang === 'qu' ? 'rounded bg-secondary px-2 py-1 text-sm font-bold text-white' : inactiveClass
        }`}
        onClick={() => setLang('qu')}
        type="button"
      >
        {t.langQU}
      </button>
    </div>
  );
}
