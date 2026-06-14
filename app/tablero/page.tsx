'use client';

import { useRouter } from 'next/navigation';
import type { Paciente } from '@/data/pacientes';
import { pacientes } from '@/data/pacientes';
import { rutaClinica } from '@/data/ruta-clinica';

type EstadoTablero = 'en-tratamiento' | 'riesgo-demora' | 'en-proceso';

const tiempoEnPaso: Record<string, string> = {
  'ana-torres': '6 días',
  'maria-quispe': '14 días',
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
  const totalPacientes = 185; // Static to match design or use pacientes.length
  const pacientesTratamiento = pacientes.filter((paciente) => calcularEstado(paciente) === 'en-tratamiento').length;

  return (
    <div className="bg-[#f8f9ff] text-on-background min-h-screen pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 bg-primary shadow-sm">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary-fixed" data-icon="healing">healing</span>
          <span className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-bold text-primary-fixed">RutalREN</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-6 text-primary-fixed/80 font-label-lg mr-4">
            <span className="cursor-pointer hover:text-white transition-colors" onClick={() => router.push('/')}>Route</span>
            <span className="cursor-pointer hover:text-white transition-colors font-bold text-white">Dashboard</span>
            <span className="cursor-pointer hover:text-white transition-colors">Care</span>
          </div>
          <span className="material-symbols-outlined text-primary-fixed cursor-pointer" data-icon="account_circle">account_circle</span>
        </div>
      </header>

      <main className="pt-24 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <button
          className="mb-4 min-h-[44px] text-sm font-medium text-primary transition-colors hover:text-secondary active:scale-[0.98]"
          onClick={() => router.push('/login-institucional')}
          type="button"
        >
          ← Volver al acceso institucional
        </button>

        <section className="mb-stack-lg">
          <h1 className="font-display-lg text-display-lg text-primary mb-1">Tablero Institucional</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Vista para médicos y personal administrativo</p>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-gutter mb-stack-lg">
          <div className="bg-white p-5 rounded-xl shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border border-outline-variant/20 flex flex-col justify-between hover:translate-y-[-2px] transition-transform cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className="text-on-surface-variant font-label-sm uppercase tracking-wider">Total Pacientes</span>
              <div className="bg-surface-container rounded-full p-2">
                <span className="material-symbols-outlined text-primary text-[20px]">group</span>
              </div>
            </div>
            <div className="font-display-lg text-display-lg text-on-surface">{totalPacientes}</div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border-2 border-error/10 flex flex-col justify-between hover:translate-y-[-2px] transition-transform cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className="text-error font-label-sm uppercase tracking-wider">Riesgo de demora</span>
              <div className="bg-error-container rounded-full p-2">
                <span className="material-symbols-outlined text-error text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              </div>
            </div>
            <div className="font-display-lg text-display-lg text-error">4</div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border border-outline-variant/20 flex flex-col justify-between hover:translate-y-[-2px] transition-transform cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className="text-on-surface-variant font-label-sm uppercase tracking-wider">Tratamiento activo</span>
              <div className="bg-secondary-container/20 rounded-full p-2">
                <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </div>
            </div>
            <div className="font-display-lg text-display-lg text-on-surface">{pacientesTratamiento > 0 ? pacientesTratamiento : 120}</div>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border border-outline-variant/20 flex flex-col justify-between hover:translate-y-[-2px] transition-transform cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <span className="text-on-surface-variant font-label-sm uppercase tracking-wider">Citas hoy</span>
              <div className="bg-tertiary-fixed rounded-full p-2">
                <span className="material-symbols-outlined text-tertiary text-[20px]">event</span>
              </div>
            </div>
            <div className="font-display-lg text-display-lg text-on-surface">15</div>
          </div>
        </section>

        <section className="flex items-center justify-between mb-stack-md">
          <h2 className="font-headline-md text-headline-md text-primary">Pacientes Prioritarios</h2>
          <div className="flex gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-outline text-label-sm font-label-sm hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Filtrar
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {pacientes.map((paciente) => {
            const paso = rutaClinica.find((item) => item.id === paciente.pasoActualId);
            const estado = paciente.id === 'lucia-cuidadora' ? 'riesgo-demora' : calcularEstado(paciente);
            const tiempo = tiempoEnPaso[paciente.id] ?? 'Sin dato';

            let badgeWrapper = 'bg-surface-container text-on-surface-variant';
            let badgeIcon = 'check_circle';
            let badgeText = 'En proceso';
            let fill = false;
            let currentStepStyle = 'bg-surface-container rounded-lg p-3';
            let timeColor = 'text-on-surface-variant';

            if (estado === 'riesgo-demora') {
              badgeWrapper = 'bg-error-container/40 text-error';
              badgeIcon = 'error';
              badgeText = 'En riesgo';
              fill = true;
              currentStepStyle = 'bg-secondary-container/10 border border-secondary/10 rounded-lg p-3 shadow-[0_0_15px_rgba(15,174,191,0.2)]';
              timeColor = 'text-error font-bold';
            } else if (estado === 'en-tratamiento') {
              badgeWrapper = 'bg-surface-container text-on-surface-variant';
              badgeIcon = 'pending';
              badgeText = 'En tratamiento';
            }

            return (
              <div key={paciente.id} className="bg-white rounded-xl shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border border-outline-variant/30 overflow-hidden group">
                <div className="p-5">
                  <div className="flex flex-col gap-4 mb-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center font-display-lg text-primary text-xl uppercase">
                          {paciente.nombre.charAt(0)}
                        </div>
                        {estado === 'riesgo-demora' && (
                          <div className="absolute -bottom-1 -right-1 bg-white p-0.5 rounded-full">
                            <div className="bg-error w-4 h-4 rounded-full flex items-center justify-center">
                              <span className="material-symbols-outlined text-white text-[10px]">priority_high</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-headline-md text-headline-md text-on-surface">{paciente.nombre}</h3>
                        <p className="text-label-sm font-label-sm text-on-surface-variant">{paciente.edad} años • {paciente.procedencia.split(',')[0]}</p>
                      </div>
                    </div>
                    <div className={`${badgeWrapper} px-3 py-1 rounded-full text-label-sm font-bold flex items-center gap-1`}>
                      <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: fill ? "'FILL' 1" : undefined }}>{badgeIcon}</span>
                      {badgeText}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg border-t border-outline-variant/10 pt-4">
                    <div>
                      <p className="text-label-sm text-on-surface-variant font-label-sm uppercase mb-1">Paso actual</p>
                      <div className={currentStepStyle}>
                        <p className={estado === 'riesgo-demora' ? 'text-secondary font-bold text-body-md' : 'text-on-surface font-bold text-body-md'}>
                          {paso?.titulo ?? paciente.pasoActualId}
                        </p>
                        <p className="text-on-surface-variant text-label-sm mt-1">Tiempo en paso: <span className={timeColor}>{tiempo}</span></p>
                      </div>
                    </div>
                    {paciente.proximaCita && (
                      <div className="flex flex-col justify-end">
                        <p className="text-label-sm text-on-surface-variant font-label-sm uppercase mb-1">Próxima cita</p>
                        <p className="text-on-surface font-semibold text-body-md">{paciente.proximaCita.fecha}</p>
                        <p className="text-on-surface-variant text-label-sm">{paciente.proximaCita.servicio.split('—')[0]}</p>
                      </div>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => router.push(`/ruta/${paciente.id}`)}
                  className={`min-h-[44px] w-full ${estado === 'riesgo-demora' ? 'bg-secondary hover:bg-secondary/90' : 'bg-primary hover:bg-primary/95'} text-white font-bold py-3 flex items-center justify-center gap-2 transition-all active:scale-[0.99]`}
                >
                  Ver ruta
                  <span className="material-symbols-outlined text-[20px]">open_in_new</span>
                </button>
              </div>
            );
          })}
        </section>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-margin-mobile py-2 pb-safe bg-surface border-t border-outline-variant/10 shadow-[0px_-4px_20px_rgba(2,62,115,0.08)]">
        <div className="flex flex-col items-center justify-center text-on-surface-variant group cursor-pointer" onClick={() => router.push('/')}>
          <span className="material-symbols-outlined text-[24px]">route</span>
          <span className="font-label-sm text-label-sm mt-1">Ruta</span>
        </div>
        <div className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 group cursor-pointer">
          <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="font-label-sm text-label-sm mt-1">Tablero</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant group cursor-pointer">
          <span className="material-symbols-outlined text-[24px]">medical_services</span>
          <span className="font-label-sm text-label-sm mt-1">Cuidado</span>
        </div>
        <div className="flex flex-col items-center justify-center text-on-surface-variant group cursor-pointer">
          <span className="material-symbols-outlined text-[24px]">person</span>
          <span className="font-label-sm text-label-sm mt-1">Perfil</span>
        </div>
      </nav>
    </div>
  );
}
