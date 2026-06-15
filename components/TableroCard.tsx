'use client';

import { ExternalLink, UserCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Paciente } from '@/data/pacientes';
import { useI18n } from '@/lib/i18n';

export type EstadoTablero = 'en-tratamiento' | 'en-proceso' | 'riesgo-demora';

interface TableroCardProps {
  paciente: Paciente;
  pasoNombre: string;
  estado: EstadoTablero;
  tiempoEnPaso: string;
}

export function TableroCard({ paciente, pasoNombre, estado, tiempoEnPaso }: TableroCardProps) {
  const router = useRouter();
  const t = useI18n();
  const badge =
    estado === 'en-tratamiento'
      ? 'bg-green-100 text-green-700'
      : estado === 'riesgo-demora'
        ? 'bg-amber-100 text-amber-700'
        : 'bg-blue-100 text-blue-700';
  const estadoTexto =
    estado === 'en-tratamiento' ? t.tableroCompletado : estado === 'riesgo-demora' ? t.tableroAlRiesgo : t.tableroEnProceso;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col items-start gap-3 md:flex-row">
        <UserCircle2 aria-hidden="true" className="h-10 w-10 shrink-0 text-brand-celeste" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-brand-azul">{paciente.nombre}</h2>
              <p className="text-sm text-slate-500">{paciente.edad} {t.anios} · {paciente.procedencia}</p>
            </div>
            <span className={`rounded-full px-2 py-1 text-sm font-medium ${badge}`}>{estadoTexto}</span>
          </div>
          <dl className="mt-3 grid gap-2 text-sm text-slate-700">
            <div>
              <dt className="font-semibold text-brand-dark">{t.tableropaso}</dt>
              <dd>{pasoNombre}</dd>
            </div>
            <div>
              <dt className="font-semibold text-brand-dark">{t.tableroProximaCita}</dt>
              <dd>
                {paciente.proximaCita ? `${paciente.proximaCita.fecha} · ${paciente.proximaCita.servicio}` : t.sinCitaProgramada}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-brand-dark">{t.tiempoEnPasoActual}</dt>
              <dd>{tiempoEnPaso}</dd>
            </div>
          </dl>
          <button
            className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-brand-celeste px-4 py-3 text-sm font-medium text-brand-azul"
            onClick={() => router.push(`/ruta/${paciente.id}`)}
            type="button"
          >
            {t.verRuta}
            <ExternalLink aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
