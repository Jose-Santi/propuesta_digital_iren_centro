'use client';

import { ArrowRight, Hospital, LayoutDashboard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { pacientes } from '@/data/pacientes';
import { useI18n } from '@/lib/i18n';

export default function HomePage() {
  const router = useRouter();
  const t = useI18n();

  return (
    <div className="space-y-5">
      <section className="rounded-xl bg-brand-light p-5">
        <Hospital aria-hidden="true" className="h-12 w-12 text-brand-azul" />
        <h1 className="mt-3 text-3xl font-bold text-brand-azul">RutaIREN</h1>
        <p className="mt-2 text-base text-slate-600">{t.inicioDescripcion}</p>
      </section>

      <section
        aria-labelledby="demo-credentials"
        className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-sm"
      >
        <h2 id="demo-credentials" className="text-base font-semibold">
          Modo demo — Prueba con los siguientes pacientes:
        </h2>
        <dl className="mt-3 grid gap-1.5 text-sm">
          {pacientes.map((paciente) => (
            <div
              className="flex items-center justify-between gap-3 rounded-lg bg-white/70 px-3 py-2"
              key={paciente.id}
            >
              <dt className="shrink-0 font-semibold">DNI: {paciente.dni}</dt>
              <dd className="truncate text-right">{paciente.nombre}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-3">
        <button
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-azul px-4 py-3 text-base font-medium text-white"
          onClick={() => router.push('/login')}
          type="button"
        >
          {t.ingresarManual}
          <ArrowRight aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand-celeste px-4 py-3 text-base font-medium text-brand-azul"
          onClick={() => router.push('/tablero')}
          type="button"
        >
          <LayoutDashboard aria-hidden="true" className="h-5 w-5" />
          {t.irTablero}
        </button>
      </section>
    </div>
  );
}
