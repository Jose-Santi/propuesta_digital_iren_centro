'use client';

import { useRouter } from 'next/navigation';
import { pacientes } from '@/data/pacientes';
import { useI18n } from '@/lib/i18n';

export default function HomePage() {
  const router = useRouter();
  const t = useI18n();

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 bg-surface/80 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">healing</span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold text-primary tracking-tight">RutalREN</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-3 py-1 rounded-full bg-secondary text-on-secondary font-label-lg text-label-lg transition-all active:scale-95">ES</button>
          <button className="px-3 py-1 rounded-full text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container transition-all">QU</button>
          <span className="material-symbols-outlined text-on-surface-variant text-2xl cursor-pointer">account_circle</span>
        </div>
      </header>

      <main className="pt-24 pb-12 px-margin-mobile max-w-lg mx-auto flex flex-col gap-stack-lg">
        <section className="bg-white rounded-[32px] p-8 tonal-elevation flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-secondary-container rounded-[24px] flex items-center justify-center mb-6 shadow-inner overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
            <span className="material-symbols-outlined text-secondary text-5xl relative z-10" style={{ fontVariationSettings: "'FILL' 1" }}>healing</span>
          </div>
          <h2 className="font-display-lg text-display-lg text-primary mb-3">RutalREN</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            {t.inicioDescripcion}
          </p>
        </section>

        <section className="bg-white rounded-[24px] p-6 tonal-elevation border border-secondary-fixed/20">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-secondary-fixed-dim">lightbulb</span>
            <h3 className="font-headline-md text-headline-md text-on-surface">
              Modo demo <span className="font-normal text-on-surface-variant">— Prueba con los siguientes pacientes:</span>
            </h3>
          </div>
          <div className="space-y-0 bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/30">
            {pacientes.map((paciente) => (
              <div
                key={paciente.id}
                className="patient-row group flex items-center justify-between p-4 border-b border-outline-variant/10 hover:bg-white transition-colors cursor-pointer"
                onClick={() => {
                  router.push(`/ruta/${paciente.id}`);
                }}
              >
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">DNI: {paciente.dni}</span>
                  <span className="font-body-md text-body-md font-semibold text-primary">{paciente.nombre}</span>
                </div>
                <span className="material-symbols-outlined text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward_ios</span>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-4 mt-4">
          <button 
            onClick={() => router.push('/login')}
            className="w-full h-16 bg-primary-container hover:bg-primary-container/90 text-white rounded-full flex items-center justify-center gap-3 font-headline-md text-headline-md tonal-elevation transition-all active:scale-[0.98]"
          >
            <span>{t.ingresarManual}</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <button 
            onClick={() => router.push('/tablero')}
            className="w-full h-16 border-2 border-secondary hover:bg-secondary/5 text-secondary rounded-full flex items-center justify-center gap-3 font-headline-md text-headline-md transition-all active:scale-[0.98]"
          >
            <span>{t.irTablero}</span>
            <span className="material-symbols-outlined">grid_view</span>
          </button>
        </div>

        <div className="mt-8 flex justify-center opacity-20 pointer-events-none">
          <img alt="Healthcare Pattern" className="w-48 grayscale mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLYBoVx6V5hywLIvin13W3jSilEQ53UVlKS9MT7j4sIHJfzvjhveSSgrEFKVQS_5tyQnUerZ66RXeOr57boE5bIOwbGuNrmtKDqYGLkfe8MCKFIQPwODYcdmZYIavD5_o0AYFTO7jibz_HwZKhUkt-zD_sO2m6hJ_Hj_pZ92mvOkkP-r71R4GictStRpm6v7l_J501yAXGwoABUkxx7rVtQNNWbb78XZU5fx779y6FTgSwUIno33aIWJg3LrnSLe9jfuOw-dNyiiPg"/>
        </div>
      </main>
    </>
  );
}
