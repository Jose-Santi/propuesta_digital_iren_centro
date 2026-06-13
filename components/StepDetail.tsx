'use client';

import {
  ArrowLeft,
  CalendarCheck,
  ClipboardList,
  Clock,
  FlaskConical,
  HeartPulse,
  Lightbulb,
  MapPin,
  ScanLine,
  Scissors,
  Stethoscope,
  Zap,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { DocumentList } from '@/components/DocumentList';
import type { PasoClinico } from '@/data/ruta-clinica';
import { useI18n } from '@/lib/i18n';

type StepStatus = 'completado' | 'actual' | 'pendiente';

interface StepDetailProps {
  paso: PasoClinico;
  status: StepStatus;
}

const icons = {
  CalendarCheck,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  ScanLine,
  Scissors,
  Stethoscope,
  Zap,
};

export function StepDetail({ paso, status }: StepDetailProps) {
  const router = useRouter();
  const t = useI18n();
  const Icon = icons[paso.icono as keyof typeof icons] ?? ClipboardList;
  const statusLabel = status === 'completado' ? t.pasoCompletado : status === 'actual' ? t.pasoActual : t.pasoPendiente;

  return (
    <article className="space-y-4">
      <header className="rounded-xl bg-white p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-azul">
            <Icon aria-hidden="true" className="h-7 w-7" />
          </div>
          <div>
            <p className="mb-1 inline-flex rounded-full bg-brand-celeste/15 px-2 py-1 text-sm font-medium text-brand-azul">
              {statusLabel}
            </p>
            <h1 className="text-xl font-bold text-brand-azul">{paso.titulo}</h1>
            <p className="mt-1 text-sm text-slate-500">{paso.tituloTecnico}</p>
          </div>
        </div>
      </header>

      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-brand-azul">{t.queEs}</h2>
        <p className="mt-2 text-base text-slate-700">{paso.descripcion}</p>
      </section>

      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-brand-azul">{t.quePasara}</h2>
        <p className="mt-2 text-base text-slate-700">{paso.quePasara}</p>
      </section>

      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-brand-azul">
          <MapPin aria-hidden="true" className="h-5 w-5" />
          {t.adondeIr}
        </h2>
        <p className="mt-2 rounded-lg bg-brand-light p-3 text-base font-medium text-brand-dark">{paso.adondeIr}</p>
      </section>

      <DocumentList documentos={paso.documentosRequeridos} titulo={t.queLlevar} />

      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-brand-azul">
          <Clock aria-hidden="true" className="h-5 w-5" />
          {t.tiempoEstimado}
        </h2>
        <p className="mt-2 text-base text-slate-700">{paso.tiempoEstimado}</p>
      </section>

      <section className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-amber-800">
          <Lightbulb aria-hidden="true" className="h-5 w-5" />
          {t.consejo}
        </h2>
        <p className="mt-2 text-base text-amber-950">{paso.consejoPaciente}</p>
      </section>

      <button
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-azul px-4 py-3 text-base font-medium text-white"
        onClick={() => router.back()}
        type="button"
      >
        <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        {t.volverRuta}
      </button>
    </article>
  );
}
