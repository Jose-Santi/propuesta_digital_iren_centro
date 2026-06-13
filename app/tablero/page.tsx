'use client';

import { Home, LayoutDashboard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { TableroCard, type EstadoTablero } from '@/components/TableroCard';
import type { Paciente } from '@/data/pacientes';
import { pacientes } from '@/data/pacientes';
import { rutaClinica } from '@/data/ruta-clinica';
import { useI18n } from '@/lib/i18n';

const tiempoEnPaso: Record<string, string> = {
  'ana-referida': '6 días',
  'rosa-tratamiento': '14 días',
  'juana-radioterapia': '8 sesiones',
  'lucia-cuidadora': '112 días acumulados',
};

function calcularEstado(paciente: Paciente): EstadoTablero {
  const pasosAvanzados = ['cirugia-oncologica', 'radioterapia', 'seguimiento'];
  const pasosCriticos = ['examenes-preoperatorios', 'programacion-tratamiento'];

  if (pasosAvanzados.includes(paciente.pasoActualId)) return 'en-tratamiento';
  if (pasosCriticos.includes(paciente.pasoActualId)) return 'riesgo-demora';
  return 'en-proceso';
}

export default function TableroPage() {
  const router = useRouter();
  const t = useI18n();
  const totalPacientes = pacientes.length;
  const pacientesTratamiento = pacientes.filter((paciente) => calcularEstado(paciente) === 'en-tratamiento').length;

  return (
    <div className="space-y-5">
      <section className="rounded-xl bg-white p-5 shadow-sm">
        <LayoutDashboard aria-hidden="true" className="h-10 w-10 text-brand-azul" />
        <h1 className="mt-3 text-2xl font-bold text-brand-azul">{t.tablerotitulo}</h1>
        <p className="mt-1 text-base text-slate-600">{t.tableroSubtitulo}</p>
      </section>

      <section className="grid grid-cols-2 gap-3" aria-label="Métricas resumen">
        <Metric label="Pacientes" value={String(totalPacientes)} />
        <Metric label={t.tableroAlRiesgo} value="1" />
        <Metric label="Tratamiento activo" value={String(pacientesTratamiento)} />
        <Metric label="Citas hoy" value="0" />
      </section>

      <section className="space-y-3" aria-label="Pacientes en seguimiento">
        {pacientes.map((paciente) => {
          const paso = rutaClinica.find((item) => item.id === paciente.pasoActualId);
          const estado = paciente.id === 'lucia-cuidadora' ? 'riesgo-demora' : calcularEstado(paciente);
          return (
            <TableroCard
              key={paciente.id}
              estado={estado}
              paciente={paciente}
              pasoNombre={paso?.titulo ?? paciente.pasoActualId}
              tiempoEnPaso={tiempoEnPaso[paciente.id] ?? 'Sin dato'}
            />
          );
        })}
      </section>

      <button
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-azul px-4 py-3 text-base font-medium text-white"
        onClick={() => router.push('/')}
        type="button"
      >
        <Home aria-hidden="true" className="h-5 w-5" />
        {t.volverInicio}
      </button>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-2xl font-bold text-brand-azul">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-600">{label}</p>
    </article>
  );
}
