import { redirect } from 'next/navigation';
import { AlertaBanner } from '@/components/AlertaBanner';
import { StepCard } from '@/components/StepCard';
import { pacientes } from '@/data/pacientes';
import { rutaClinica } from '@/data/ruta-clinica';

interface RutaPageProps {
  params: {
    pacienteId: string;
  };
}

export default function RutaPage({ params }: RutaPageProps) {
  const paciente = pacientes.find((item) => item.id === params.pacienteId);

  if (!paciente) redirect('/');

  const pasoActual = rutaClinica.find((paso) => paso.id === paciente.pasoActualId);

  return (
    <div className="space-y-4">
      <section className="rounded-xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-normal text-brand-celeste">Ruta personalizada</p>
        <h1 className="mt-1 text-2xl font-bold text-brand-azul">{paciente.nombre}</h1>
        <p className="mt-1 text-base text-slate-600">{paciente.descripcionBreve}</p>
        <p className="mt-3 rounded-lg bg-brand-light p-3 text-sm font-medium text-brand-dark">
          Paso actual: {pasoActual?.titulo ?? paciente.pasoActualId}
        </p>
      </section>

      <AlertaBanner proximaCita={paciente.proximaCita} />

      <section aria-label="Línea de tiempo de atención" className="space-y-0">
        {rutaClinica.map((paso, index) => {
          const status = paciente.pasosCompletadosIds.includes(paso.id)
            ? 'completado'
            : paciente.pasoActualId === paso.id
              ? 'actual'
              : 'pendiente';
          const connectorColor =
            status === 'completado' ? 'bg-estado-completado' : status === 'actual' ? 'bg-brand-azul' : 'bg-slate-300';

          return (
            <div key={paso.id}>
              <StepCard paso={paso} pacienteId={paciente.id} status={status} />
              {index < rutaClinica.length - 1 ? <div aria-hidden="true" className={`mx-auto h-6 w-0.5 ${connectorColor}`} /> : null}
            </div>
          );
        })}
      </section>
    </div>
  );
}
