'use client';

import { redirect, useRouter } from 'next/navigation';
import { LangToggle } from '@/components/LangToggle';
import { PatientInfoButton } from '@/components/PatientInfoButton';
import { SymbolIcon } from '@/components/SymbolIcon';
import { getPacienteById, getRutaClinica } from '@/lib/localized-data';
import { useI18n, useLang } from '@/lib/i18n';

export default function RutaPage({ params }: { params: { pacienteId: string } }) {
  const router = useRouter();
  const t = useI18n();
  const lang = useLang();
  const paciente = getPacienteById(params.pacienteId, lang);
  const rutaClinica = getRutaClinica(lang);

  if (!paciente) redirect('/');

  const currentStep = rutaClinica.find((paso) => paso.id === paciente.pasoActualId);
  const currentStepIndex = rutaClinica.findIndex((paso) => paso.id === paciente.pasoActualId);
  const progressPercentage = (paciente.pasosCompletadosIds.length / rutaClinica.length) * 100;
  const isContinuityRisk = ['examenes-preoperatorios', 'programacion-tratamiento', 'cirugia-oncologica'].includes(
    paciente.pasoActualId,
  );

  return (
    <div className="min-h-screen bg-background text-on-background pb-20">
      <header className="fixed left-0 top-0 z-50 flex min-h-16 w-full items-center justify-between gap-2 bg-surface px-margin-mobile py-2 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
        <div className="flex min-w-0 items-center gap-2">
          <SymbolIcon className="text-3xl text-primary" name="healing" />
          <h1 className="hidden font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary sm:block">RutaIREN</h1>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <nav aria-label={t.idioma}>
            <LangToggle variant="light" />
          </nav>
          <PatientInfoButton paciente={paciente} />
          <button 
            onClick={() => router.push('/')}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-surface-container px-2 text-primary transition-colors duration-150 hover:bg-surface-container-high active:scale-95 sm:px-3"
            type="button"
          >
            <SymbolIcon className="text-primary" name="logout" />
            <span className="hidden font-label-lg text-label-lg sm:inline">{t.volver}</span>
          </button>
        </div>
      </header>

      <main className="pt-24 pb-32 px-margin-mobile max-w-container-max-width mx-auto">
        <section className="mb-stack-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="grid gap-5 rounded-lg border border-outline-variant/20 bg-surface-container-lowest p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] md:grid-cols-[auto_1fr_auto] md:items-center md:p-6">
            <div className="relative h-16 w-16">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary-fixed bg-primary-fixed text-display-lg font-display-lg uppercase text-primary">
                {paciente.nombre.charAt(0)}
              </div>
              <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-green-600"></div>
            </div>
            <div className="min-w-0">
              <h2 className="font-headline-md text-headline-md text-primary">{t.rutaDe} {paciente.nombre}</h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-body-md text-on-surface-variant">{t.edad}: {paciente.edad} {t.anios}</span>
                <span className="font-body-md text-on-surface-variant">{paciente.procedencia}</span>
                <span className="rounded-full bg-secondary-container/30 px-3 py-1 text-label-sm font-bold text-secondary">
                  {paciente.seguro}
                </span>
              </div>
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between gap-3 text-label-sm font-label-sm text-on-surface-variant">
                  <span>{t.progresoRuta}</span>
                  <span>
                    {paciente.pasosCompletadosIds.length}/{rutaClinica.length} {t.pasosCompletados}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-container">
                  <div className="h-full bg-secondary" style={{ width: `${progressPercentage}%` }} />
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-surface-container-low p-4 md:min-w-52">
              <p className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.pasoActualLabel}</p>
              <p className="mt-1 font-headline-md text-headline-md text-primary">{currentStep?.titulo ?? paciente.pasoActualId}</p>
              <p className="mt-1 text-sm text-on-surface-variant">
                {t.pasoLabel} {currentStepIndex + 1} {t.enProceso.toLowerCase()}
              </p>
            </div>
          </div>
        </section>

        <section className="mb-stack-lg grid gap-4 md:grid-cols-3">
          <article className="rounded-lg border border-outline-variant/20 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
            <SymbolIcon className="text-secondary" name="assignment_turned_in" />
            <h3 className="mt-2 font-headline-md text-headline-md text-primary">{t.siguienteAccion}</h3>
            <p className="mt-2 text-body-md font-body-md text-on-surface-variant">
              {currentStep?.descripcion ?? paciente.descripcionBreve}
            </p>
            {currentStep ? (
              <button
                className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-secondary px-4 py-2 text-label-lg font-label-lg text-secondary transition-colors hover:bg-secondary-container/20"
                onClick={() => router.push(`/ruta/${paciente.id}/paso/${currentStep.id}`)}
                type="button"
              >
                {t.verRequisitos}
                <SymbolIcon className="text-[18px]" name="arrow_forward" />
              </button>
            ) : null}
          </article>

          <article className="rounded-lg border border-outline-variant/20 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
            <SymbolIcon className="text-secondary" name="notifications_active" />
            <h3 className="mt-2 font-headline-md text-headline-md text-primary">{t.recordatorioCitaTitulo}</h3>
            <p className="mt-2 text-body-md font-body-md text-on-surface-variant">
              {paciente.proximaCita ? `${paciente.proximaCita.fecha} · ${paciente.proximaCita.hora}` : t.sinCitaRuta}
            </p>
            <p className="mt-3 rounded-lg bg-surface-container-low px-3 py-2 text-sm font-semibold text-on-surface">
              {t.canalPreferido}: {t.whatsappOLlamada}
            </p>
          </article>

          <article className="rounded-lg border border-outline-variant/20 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
            <SymbolIcon className="text-secondary" name="support_agent" />
            <h3 className="mt-2 font-headline-md text-headline-md text-primary">{t.ayudaHumanaTitulo}</h3>
            <p className="mt-2 text-body-md font-body-md text-on-surface-variant">{t.ayudaHumanaTexto}</p>
            <p className="mt-3 rounded-lg bg-surface-container-low px-3 py-2 text-sm font-semibold text-on-surface">
              {t.datosProtegidos}
            </p>
          </article>
        </section>

        {isContinuityRisk ? (
          <section className="mb-stack-lg rounded-lg border border-error/30 bg-error-container/40 p-5 text-on-error-container">
            <div className="flex gap-3">
              <SymbolIcon className="text-error" name="warning" />
              <div>
                <h2 className="font-headline-md text-headline-md text-error">{t.alertaContinuidadTitulo}</h2>
                <p className="mt-1 text-body-md font-body-md">{t.alertaContinuidadTexto}</p>
              </div>
            </div>
          </section>
        ) : null}

        {paciente.proximaCita && (
          <section className="mb-stack-lg">
            <div className="overflow-hidden rounded-lg border-l-4 border-[#0faebf] bg-surface-container-lowest shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#0faebf]/10 flex items-center justify-center">
                    <SymbolIcon className="text-[#0faebf]" name="schedule" />
                  </div>
                  <div>
                    <p className="font-label-sm text-[#0faebf] uppercase">{t.proximaCita}</p>
                    <h3 className="font-headline-md text-headline-md text-on-surface">{paciente.proximaCita.servicio}</h3>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface-container-low/50 p-5 rounded-lg border border-outline-variant/10">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <SymbolIcon className="mt-1 text-sm text-on-surface-variant" name="calendar_today" />
                      <div>
                        <p className="font-label-sm text-on-surface-variant">{t.citaFecha}</p>
                        <p className="font-body-md text-on-surface font-semibold">{paciente.proximaCita.fecha}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <SymbolIcon className="mt-1 text-sm text-on-surface-variant" name="alarm" />
                      <div>
                        <p className="font-label-sm text-on-surface-variant">{t.citaHora}</p>
                        <p className="font-body-md text-on-surface font-semibold">{paciente.proximaCita.hora}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <SymbolIcon className="mt-1 text-sm text-on-surface-variant" name="location_on" />
                      <div>
                        <p className="font-label-sm text-on-surface-variant">{t.citaUbicacion}</p>
                        <p className="font-body-md text-on-surface font-semibold">{paciente.proximaCita.ubicacion}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 border-t md:border-t-0 md:border-l border-outline-variant/20 pt-4 md:pt-0 md:pl-6">
                    <p className="font-label-lg text-primary">{t.citaDocumentos}:</p>
                    <ul className="space-y-2">
                      {paciente.proximaCita.documentos.map((doc, i) => (
                        <li key={i} className="flex items-center gap-2 text-on-surface-variant font-body-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0faebf]" aria-hidden="true"></span> {doc}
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
                      <SymbolIcon className="text-white" name="check" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-label-sm text-on-surface-variant">{t.pasoLabel} {paso.orden}</span>
                        <span className="font-label-sm text-[#16a34a] font-semibold px-2 py-0.5 bg-[#16a34a]/10 rounded-full">{t.pasoCompletado}</span>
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
                      <SymbolIcon className="text-white" name="medical_services" />
                    </div>
                    <div className="current-step-pulse flex-1 bg-primary-container p-6 rounded-2xl border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-label-sm text-primary-fixed">{t.pasoLabel} {paso.orden}</span>
                        <span className="font-label-sm text-on-secondary font-bold px-2 py-0.5 bg-secondary rounded-full">{t.pasoActual}</span>
                      </div>
                      <h4 className="font-headline-md text-white">{paso.titulo}</h4>
                      <p className="font-body-md text-primary-fixed mt-2 mb-6">{paso.descripcion}</p>
                      <button 
                        onClick={() => router.push(`/ruta/${paciente.id}/paso/${paso.id}`)}
                        className="w-full bg-secondary text-white py-4 px-6 rounded-xl font-label-lg flex items-center justify-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-all active:scale-[0.98]"
                        type="button"
                      >
                        {t.verDetalle}
                        <SymbolIcon className="text-sm" name="arrow_forward" />
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div key={paso.id} className="relative z-10 flex gap-6 opacity-60 pb-12">
                  <div className="flex-none w-10 h-10 rounded-full bg-surface-dim flex items-center justify-center">
                    <SymbolIcon className="text-on-surface-variant" name="lock" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-label-sm text-on-surface-variant">{t.pasoLabel} {paso.orden}</span>
                      <span className="font-label-sm text-on-surface-variant">{t.pasoPendiente}</span>
                    </div>
                    <h4 className="font-headline-md text-on-surface">{paso.titulo}</h4>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

    </div>
  );
}
