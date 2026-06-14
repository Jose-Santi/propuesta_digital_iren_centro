'use client';

import { notFound, redirect, useRouter } from 'next/navigation';
import { pacientes } from '@/data/pacientes';
import { rutaClinica } from '@/data/ruta-clinica';

export default function PasoPage({ params }: { params: { pacienteId: string; pasoId: string } }) {
  const router = useRouter();
  const paciente = pacientes.find((item) => item.id === params.pacienteId);
  if (!paciente) redirect('/');

  const paso = rutaClinica.find((item) => item.id === params.pasoId);
  if (!paso) notFound();

  const status = paciente.pasosCompletadosIds.includes(paso.id)
    ? 'completado'
    : paciente.pasoActualId === paso.id
      ? 'actual'
      : 'pendiente';

  const getStatusText = () => {
    if (status === 'completado') return 'Completado';
    if (status === 'actual') return 'Aquí estás ahora';
    return 'Próximo paso';
  };

  const getStatusBadgeStyles = () => {
    if (status === 'completado') return 'bg-[#16a34a] text-white';
    if (status === 'actual') return 'bg-secondary text-on-secondary';
    return 'bg-surface-variant text-on-surface-variant';
  };

  return (
    <div className="bg-background text-on-surface min-h-screen pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-surface shadow-sm">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary" data-icon="healing">healing</span>
          <span className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">RutalREN</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-secondary/10 rounded-full">
            <span className="text-secondary font-label-lg uppercase">ES</span>
            <span className="text-outline-variant">|</span>
            <span className="text-on-surface-variant font-label-lg">QU</span>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low transition-colors p-2 rounded-full cursor-pointer">account_circle</span>
        </div>
      </header>

      <main className="pt-24 px-margin-mobile max-w-container-max-width mx-auto space-y-stack-lg">
        <section className="bg-surface-container-low border border-secondary/20 rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-[80px]">domain_verification</span>
          </div>
          <div className="relative z-10">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary mb-1">{paso.titulo}</h1>
            <p className="font-body-md text-on-surface-variant mb-4">{paso.tituloTecnico}</p>
            <span className={`inline-flex items-center px-3 py-1 rounded-full font-label-sm ${getStatusBadgeStyles()}`}>
              {getStatusText()}
            </span>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
          <article className="bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-secondary">help</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">¿Qué es este paso?</h2>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {paso.descripcion}
            </p>
          </article>

          <article className="bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-secondary">location_on</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">¿A dónde voy?</h2>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed font-semibold">
              {paso.adondeIr}
            </p>
            <div className="mt-4 h-32 rounded-lg bg-surface-container overflow-hidden">
              <img 
                alt="Mapa del hospital" 
                className="w-full h-full object-cover grayscale opacity-50" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBt5V6rpyKh6cFpi9FIqqyCpaKSo0lfDZmqbJ5XHegu9bWdARfn7lZpREAGQexSyLhXNT6-gdT4qjmhR8prR8lHy9wDomQPIr7Y586BST1Y77B118qbAb-Yv7Ct61wovMoj8pO5HGCEe5PhXb1uhLTNyOMGrw3C891CBN6zOFx3eRrXPSsrCwUErgpXq1iUbndSE5LQcBNLzy8teCpOCKrd4L6TQ2rhIIe3D1zvrYA_lFQl4o01Pe6qYn7l5dIEWhnKPCBYM2vhRE_"
              />
            </div>
          </article>

          <article className="md:col-span-2 bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-secondary">event_repeat</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">¿Qué va a pasar?</h2>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {paso.quePasara}
            </p>
          </article>

          <article className="md:col-span-2 bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-secondary">assignment</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">¿Qué debo llevar?</h2>
            </div>
            <ul className="space-y-3">
              {paso.documentosRequeridos.map((doc, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-body-md text-on-surface-variant">{doc}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border-l-4 border-primary active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-2">
              <span className="material-symbols-outlined text-primary">schedule</span>
              <h2 className="font-headline-md text-headline-md text-on-surface">Tiempo estimado</h2>
            </div>
            <p className="font-body-md text-on-surface-variant">
              {paso.tiempoEstimado}
            </p>
          </article>

          {paso.consejoPaciente && (
            <article className="bg-[#FFF8E1] rounded-xl p-6 shadow-sm border border-yellow-200">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-yellow-700" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
                <h2 className="font-headline-md text-headline-md text-yellow-900">Consejo</h2>
              </div>
              <p className="font-body-md text-yellow-800 leading-relaxed italic">
                {paso.consejoPaciente}
              </p>
            </article>
          )}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md px-margin-mobile py-4 border-t border-outline-variant/10 z-40">
        <button 
          onClick={() => router.push(`/ruta/${paciente.id}`)}
          className="w-full bg-primary-container text-on-primary text-body-lg font-bold py-4 rounded-xl flex justify-center items-center gap-2 active:scale-95 transition-transform"
        >
          Volver a mi ruta
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
