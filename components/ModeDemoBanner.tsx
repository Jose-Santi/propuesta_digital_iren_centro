'use client';

import { useI18n } from '@/lib/i18n';

export function ModeDemoBanner() {
  const t = useI18n();

  return (
    <div className="bg-amber-400 px-2 py-1 text-center text-sm font-medium text-amber-950">
      <span aria-hidden="true">{t.modoDemoLabel} · </span>
      {t.modoDemoBanner}
    </div>
  );
}
