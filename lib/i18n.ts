'use client';

import { useContext } from 'react';
import { LangContext } from '@/context/LangContext';
import { es } from '@/locales/es';
import { qu } from '@/locales/qu';

export type Lang = 'es' | 'qu';
export type Translations = typeof es;

export function useI18n(): Translations {
  const { lang } = useContext(LangContext);
  return lang === 'qu' ? qu : es;
}

export function useLang(): Lang {
  const { lang } = useContext(LangContext);
  return lang;
}
