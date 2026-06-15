'use client';

import { notFound, redirect, useRouter } from 'next/navigation';
import { LangToggle } from '@/components/LangToggle';
import { PatientInfoButton } from '@/components/PatientInfoButton';
import { SymbolIcon } from '@/components/SymbolIcon';
import { getPacienteById, getPasoClinicoById } from '@/lib/localized-data';
import { useI18n, useLang } from '@/lib/i18n';

export default function PasoPage({ params }: { params: { pacienteId: string; pasoId: string } }) {
  const router = useRouter();
  const t = useI18n();
  const lang = useLang();
  const paciente = getPacienteById(params.pacienteId, lang);
  if (!paciente) redirect('/');

  const paso = getPasoClinicoById(params.pasoId, lang);
  if (!paso) notFound();

  const status = paciente.pasosCompletadosIds.includes(paso.id)
    ? 'completado'
    : paciente.pasoActualId === paso.id
      ? 'actual'
      : 'pendiente';

  const getStatusText = () => {
    if (status === 'completado') return t.pasoCompletado;
    if (status === 'actual') return t.pasoActual;
    return t.pasoPendiente;
  };

  const getStatusBadgeStyles = () => {
    if (status === 'completado') return 'bg-[#16a34a] text-white';
    if (status === 'actual') return 'bg-secondary text-on-secondary';
    return 'bg-surface-variant text-on-surface-variant';
  };

  return (
    <div className="bg-background text-on-surface min-h-screen pb-32">
      <header className="fixed left-0 top-0 z-50 flex min-h-16 w-full items-center justify-between gap-2 bg-surface px-margin-mobile py-2 shadow-sm">
        <div className="flex min-w-0 items-center gap-2">
          <SymbolIcon className="text-primary" name="healing" />
          <span className="hidden font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary sm:inline">RutaIREN</span>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <nav aria-label={t.idioma}>
            <LangToggle variant="light" />
          </nav>
          <PatientInfoButton paciente={paciente} />
        </div>
      </header>

      <main className="pt-24 px-margin-mobile max-w-container-max-width mx-auto space-y-stack-lg">
        <section className="bg-surface-container-low border border-secondary/20 rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <SymbolIcon className="text-[80px]" name="domain_verification" />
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
              <SymbolIcon className="text-secondary" name="help" />
              <h2 className="font-headline-md text-headline-md text-on-surface">{t.queEs}</h2>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {paso.descripcion}
            </p>
          </article>

          <article className="bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-3">
              <SymbolIcon className="text-secondary" name="location_on" />
              <h2 className="font-headline-md text-headline-md text-on-surface">{t.adondeIr}</h2>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed font-semibold">
              {paso.adondeIr}
            </p>
            <div className="mt-4 rounded-lg border border-outline-variant/30 bg-surface-container-low p-4">
              <div className="flex items-center gap-2">
                <SymbolIcon className="text-secondary" name="signpost" />
                <p className="font-label-lg text-label-lg text-primary">{t.orientacionPresencial}</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{t.orientacionPresencialTexto}</p>
            </div>
          </article>

          <article className="md:col-span-2 bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-3">
              <SymbolIcon className="text-secondary" name="event_repeat" />
              <h2 className="font-headline-md text-headline-md text-on-surface">{t.quePasara}</h2>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {paso.quePasara}
            </p>
          </article>

          <article className="md:col-span-2 bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
            <div className="flex items-center gap-3 mb-4">
              <SymbolIcon className="text-secondary" name="task_alt" />
              <h2 className="font-headline-md text-headline-md text-on-surface">{t.antesDeIr}</h2>
            </div>
            <ul className="grid gap-3 md:grid-cols-3">
              {[t.confirmaCita, t.llevaDocumentosClave, t.consultaSiDuda].map((item) => (
                <li key={item} className="rounded-lg bg-surface-container-low p-4 text-body-md font-body-md text-on-surface-variant">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="md:col-span-2 bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-4">
              <SymbolIcon className="text-secondary" name="assignment" />
              <h2 className="font-headline-md text-headline-md text-on-surface">{t.queLlevar}</h2>
            </div>
            <ul className="space-y-3">
              {paso.documentosRequeridos.map((doc, i) => (
                <li key={i} className="flex items-start gap-3">
                  <SymbolIcon className="text-[20px] text-secondary" name="check_circle" />
                  <span className="font-body-md text-on-surface-variant">{doc}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bg-white rounded-xl p-6 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] border-l-4 border-primary active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 mb-2">
              <SymbolIcon className="text-primary" name="schedule" />
              <h2 className="font-headline-md text-headline-md text-on-surface">{t.tiempoEstimado}</h2>
            </div>
            <p className="font-body-md text-on-surface-variant">
              {paso.tiempoEstimado}
            </p>
          </article>

          {paso.consejoPaciente && (
            <article className="bg-[#FFF8E1] rounded-xl p-6 shadow-sm border border-yellow-200">
              <div className="flex items-center gap-3 mb-2">
                <SymbolIcon className="text-yellow-700" name="lightbulb" />
                <h2 className="font-headline-md text-headline-md text-yellow-900">{t.consejo}</h2>
              </div>
              <p className="font-body-md text-yellow-800 leading-relaxed italic">
                {paso.consejoPaciente}
              </p>
            </article>
          )}

          <article className="bg-white rounded-xl p-6 shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-2">
              <SymbolIcon className="text-primary" name="verified_user" />
              <h2 className="font-headline-md text-headline-md text-on-surface">{t.supervisionHumanaTitulo}</h2>
            </div>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {t.supervisionHumanaTexto}
            </p>
          </article>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md px-margin-mobile py-4 border-t border-outline-variant/10 z-40">
        <button 
          onClick={() => router.push(`/ruta/${paciente.id}`)}
          className="w-full bg-primary-container text-on-primary text-body-lg font-bold py-4 rounded-xl flex justify-center items-center gap-2 active:scale-95 transition-transform"
          type="button"
        >
          {t.volverRuta}
          <SymbolIcon name="arrow_forward" />
        </button>
      </div>
    </div>
  );
}
