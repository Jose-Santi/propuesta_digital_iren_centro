'use client';

import { ArrowRight, UserCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Paciente } from '@/data/pacientes';
import { useI18n } from '@/lib/i18n';

interface PacienteCardProps {
  paciente: Paciente;
  pasoNombre: string;
}

export function PacienteCard({ paciente, pasoNombre }: PacienteCardProps) {
  const router = useRouter();
  const t = useI18n();

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <UserCircle2 aria-hidden="true" className="h-10 w-10 shrink-0 text-brand-celeste" />
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-brand-azul">{paciente.nombre}</h2>
          <p className="text-sm text-slate-500">
            {paciente.edad} {t.anios} · {paciente.procedencia}
          </p>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-700">{paciente.descripcionBreve}</p>
      <p className="mt-3 inline-flex rounded-full bg-brand-celeste/15 px-2 py-1 text-sm font-medium text-brand-azul">
        {pasoNombre}
      </p>
      <button
        className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-azul px-4 py-3 text-sm font-medium text-white"
        onClick={() => router.push(`/ruta/${paciente.id}`)}
        type="button"
      >
        {t.verRuta}
        <ArrowRight aria-hidden="true" className="h-5 w-5" />
      </button>
    </article>
  );
}
