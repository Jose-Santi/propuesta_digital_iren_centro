import { notFound, redirect } from 'next/navigation';
import { StepDetail } from '@/components/StepDetail';
import { pacientes } from '@/data/pacientes';
import { rutaClinica } from '@/data/ruta-clinica';

interface PasoPageProps {
  params: {
    pacienteId: string;
    pasoId: string;
  };
}

export default function PasoPage({ params }: PasoPageProps) {
  const paciente = pacientes.find((item) => item.id === params.pacienteId);
  if (!paciente) redirect('/');

  const paso = rutaClinica.find((item) => item.id === params.pasoId);
  if (!paso) notFound();

  const status = paciente.pasosCompletadosIds.includes(paso.id)
    ? 'completado'
    : paciente.pasoActualId === paso.id
      ? 'actual'
      : 'pendiente';

  return <StepDetail paso={paso} status={status} />;
}
