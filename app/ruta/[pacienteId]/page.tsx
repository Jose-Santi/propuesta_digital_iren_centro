'use client';

import { redirect, useRouter } from 'next/navigation';
import { pacientes } from '@/data/pacientes';
import { rutaClinica } from '@/data/ruta-clinica';

export default function RutaPage({ params }: { params: { pacienteId: string } }) {
  const router = useRouter();
  const paciente = pacientes.find((item) => item.id === params.pacienteId);

  if (!paciente) redirect('/');

  const progressPercentage = (paciente.pasosCompletadosIds.length / rutaClinica.length) * 100;

  return (
    <div className="min-h-screen bg-background text-on-background pb-20">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-surface shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">healing</span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary tracking-tight">RutalREN</h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/')}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container hover:bg-surface-container-high transition-colors active:scale-95 duration-150"
          >
            <span className="material-symbols-outlined text-primary">logout</span>
          </button>
        </div>
      </header>

      <main className="pt-24 pb-32 px-margin-mobile max-w-container-max-width mx-auto">
        <section className="mb-stack-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] flex items-center gap-5 border border-outline-variant/10">
            <div className="relative">
              <img 
                alt="Profile" 
                className="w-16 h-16 rounded-full object-cover border-2 border-primary-fixed" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA339GNmOC6JVfF2s0A4tyHmW4B2deKCJw36_-26wrdEeuv3e4bNU9acwMCxNkQMyzuGqGjqhCq8TC2PpAUnutGHBdsfjTj96QoJK2FFfjITfpBswKlaGDSEJ36uVM6zwdhaVgYoKR4_sLDrqhVz_PEhUA-uG7Vc1ABrEcsQuH6z09TDUBBmWwXXr-rE3gKyUXwwYiDWd4SwroAvQNSfLrsry1Xt0BJuXbQM2n41vOT--yKHqR4xZvMMxNzonbeoADLZt4zunQNxr5d"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-success rounded-full border-2 border-white"></div>
            </div>
            <div className="flex-1">
              <h2 className="font-headline-md text-headline-md text-primary">Ruta de {paciente.nombre}</h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                <span className="font-body-md text-on-surface-variant">Edad: {paciente.edad} años</span>
                <div className="flex items-center gap-2">
                  <span className="font-label-lg text-secondary">En proceso</span>
                  <div className="w-24 h-1.5 bg-surface-container rounded-full overflow-hidden">
                    <div className="bg-secondary h-full" style={{ width: `${progressPercentage}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {paciente.proximaCita && (
          <section className="mb-stack-lg">
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border-l-4 border-[#0faebf]">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#0faebf]/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#0faebf]" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-[#0faebf] uppercase tracking-wider">Próxima cita</p>
                    <h3 className="font-headline-md text-headline-md text-on-surface">{paciente.proximaCita.servicio}</h3>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface-container-low/50 p-5 rounded-lg border border-outline-variant/10">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-on-surface-variant text-sm mt-1">calendar_today</span>
                      <div>
                        <p className="font-label-sm text-on-surface-variant">Fecha</p>
                        <p className="font-body-md text-on-surface font-semibold">{paciente.proximaCita.fecha}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-on-surface-variant text-sm mt-1">alarm</span>
                      <div>
                        <p className="font-label-sm text-on-surface-variant">Hora</p>
                        <p className="font-body-md text-on-surface font-semibold">{paciente.proximaCita.hora}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-on-surface-variant text-sm mt-1">location_on</span>
                      <div>
                        <p className="font-label-sm text-on-surface-variant">Dónde ir</p>
                        <p className="font-body-md text-on-surface font-semibold">{paciente.proximaCita.ubicacion}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 border-t md:border-t-0 md:border-l border-outline-variant/20 pt-4 md:pt-0 md:pl-6">
                    <p className="font-label-lg text-primary">Qué llevar:</p>
                    <ul className="space-y-2">
                      {paciente.proximaCita.documentos.map((doc, i) => (
                        <li key={i} className="flex items-center gap-2 text-on-surface-variant font-body-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0faebf]"></span> {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="relative pl-4">
          <div className="absolute left-[34px] top-0 bottom-0 w-[2px] bg-outline-variant/50 z-0"></div>
          <div className="space-y-0">
            {rutaClinica.map((paso) => {
              const status = paciente.pasosCompletadosIds.includes(paso.id)
                ? 'completado'
                : paciente.pasoActualId === paso.id
                  ? 'actual'
                  : 'pendiente';

              if (status === 'completado') {
                return (
                  <div key={paso.id} className="relative z-10 flex gap-6 pb-12">
                    <div className="flex-none w-10 h-10 rounded-full bg-[#16a34a] flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-white">check</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-label-sm text-on-surface-variant">Paso {paso.orden}</span>
                        <span className="font-label-sm text-[#16a34a] font-semibold px-2 py-0.5 bg-[#16a34a]/10 rounded-full">Completado</span>
                      </div>
                      <h4 className="font-headline-md text-on-surface">{paso.titulo}</h4>
                      <p className="font-body-md text-on-surface-variant mt-1 max-w-lg">{paso.descripcion}</p>
                    </div>
                  </div>
                );
              }

              if (status === 'actual') {
                return (
                  <div key={paso.id} className="relative z-10 flex gap-6 pb-12">
                    <div className="flex-none w-10 h-10 rounded-full bg-primary-container flex items-center justify-center shadow-[0px_4px_12px_rgba(0,40,78,0.25)] ring-4 ring-primary-fixed">
                      <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
                    </div>
                    <div className="flex-1 bg-primary-container p-6 rounded-2xl shadow-lg border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-label-sm text-primary-fixed">Paso {paso.orden}</span>
                        <span className="font-label-sm text-on-secondary font-bold px-2 py-0.5 bg-secondary rounded-full">Aquí estás ahora</span>
                      </div>
                      <h4 className="font-headline-md text-white">{paso.titulo}</h4>
                      <p className="font-body-md text-primary-fixed mt-2 mb-6">{paso.descripcion}</p>
                      <button 
                        onClick={() => router.push(`/ruta/${paciente.id}/paso/${paso.id}`)}
                        className="w-full bg-secondary text-white py-4 px-6 rounded-xl font-label-lg flex items-center justify-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-all active:scale-[0.98]"
                      >
                        Ver qué necesito
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div key={paso.id} className="relative z-10 flex gap-6 opacity-60 pb-12">
                  <div className="flex-none w-10 h-10 rounded-full bg-surface-dim flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-label-sm text-on-surface-variant">Paso {paso.orden}</span>
                      <span className="font-label-sm text-on-surface-variant">Próximo paso</span>
                    </div>
                    <h4 className="font-headline-md text-on-surface">{paso.titulo}</h4>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-margin-mobile py-2 pb-safe bg-surface shadow-[0px_-4px_20px_rgba(2,62,115,0.08)] rounded-t-xl border-t border-outline-variant/10">
        <button className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-5 py-2 transition-all">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>route</span>
          <span className="font-label-sm text-label-sm mt-1">Route</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all px-4">
          <span className="material-symbols-outlined">history</span>
          <span className="font-label-sm text-label-sm mt-1">History</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all px-4">
          <span className="material-symbols-outlined">medical_services</span>
          <span className="font-label-sm text-label-sm mt-1">Care</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all px-4">
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-sm text-label-sm mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
}
