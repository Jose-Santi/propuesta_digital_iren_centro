'use client';

import {
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  Lock,
  ScanLine,
  Scissors,
  Stethoscope,
  Zap,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { PasoClinico } from '@/data/ruta-clinica';
import { useI18n } from '@/lib/i18n';

type StepStatus = 'completado' | 'actual' | 'pendiente';

interface StepCardProps {
  paso: PasoClinico;
  pacienteId: string;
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

export function StepCard({ paso, pacienteId, status }: StepCardProps) {
  const router = useRouter();
  const t = useI18n();
  const Icon = icons[paso.icono as keyof typeof icons] ?? ClipboardList;
  const isAvailable = status !== 'pendiente';
  const label = status === 'completado' ? t.pasoCompletado : status === 'actual' ? t.pasoActual : t.pasoPendiente;

  const classes = {
    completado: 'border-green-200 bg-green-50 text-slate-600',
    actual: 'border-brand-azul border-l-4 bg-white text-slate-800 shadow-md',
    pendiente: 'border-slate-200 bg-slate-50 text-slate-400',
  }[status];

  return (
    <article
      aria-current={status === 'actual' ? 'step' : undefined}
      className={`min-h-[72px] w-full rounded-xl border p-4 ${classes}`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
            status === 'completado'
              ? 'bg-green-100 text-estado-completado'
              : status === 'actual'
                ? 'bg-brand-light text-brand-azul'
                : 'bg-slate-100 text-slate-400'
          }`}
        >
          {status === 'completado' ? (
            <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
          ) : status === 'pendiente' ? (
            <Lock aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Icon aria-hidden="true" className="h-6 w-6" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold">{t.pasoLabel} {paso.orden}</span>
            <span
              className={`rounded-full px-2 py-1 text-sm font-medium ${
                status === 'actual'
                  ? 'bg-brand-celeste text-white'
                  : status === 'completado'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-slate-200 text-slate-600'
              }`}
            >
              {label}
            </span>
          </div>
          <h2 className={`text-lg font-semibold ${status === 'pendiente' ? 'text-slate-500' : 'text-brand-azul'}`}>
            {paso.titulo}
          </h2>
          <p className="mt-1 text-sm">{paso.descripcion}</p>
          {isAvailable ? (
            <button
              className="mt-3 min-h-[44px] rounded-lg border border-brand-celeste px-4 py-3 text-sm font-medium text-brand-azul"
              onClick={() => router.push(`/ruta/${pacienteId}/paso/${paso.id}`)}
              type="button"
            >
              {t.verDetalle}
            </button>
          ) : (
            <span className="mt-3 inline-block text-sm font-medium text-slate-500">
              {t.disponibleCuandoLlegues}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
