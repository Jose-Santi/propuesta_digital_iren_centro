'use client';

import { HeartPulse, Stethoscope } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { LangToggle } from '@/components/LangToggle';
import { useI18n } from '@/lib/i18n';

interface HeaderProps {
  nombrePaciente?: string;
}

export function Header({ nombrePaciente }: HeaderProps) {
  const router = useRouter();
  const t = useI18n();

  return (
    <header className="bg-primary-container px-4 text-white shadow-sm">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <HeartPulse aria-hidden="true" className="h-7 w-7 shrink-0" />
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight">RutaIREN</p>
            {nombrePaciente ? <p className="truncate text-sm leading-tight text-primary-fixed">{nombrePaciente}</p> : null}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <nav aria-label={t.idioma}>
            <LangToggle />
          </nav>
          <button
            aria-label={t.accesoInstitucional}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center text-white/70 transition-colors hover:text-white active:scale-95"
            onClick={() => router.push('/login-institucional')}
            type="button"
          >
            <Stethoscope aria-hidden="true" className="h-6 w-6 cursor-pointer" />
          </button>
        </div>
      </div>
    </header>
  );
}
