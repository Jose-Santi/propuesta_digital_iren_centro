'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LangToggle } from '@/components/LangToggle';
import { SymbolIcon, type SymbolIconName } from '@/components/SymbolIcon';
import type { Paciente } from '@/data/pacientes';
import { getPacientes, getRutaClinica } from '@/lib/localized-data';
import { useI18n, useLang, type Lang } from '@/lib/i18n';

type EstadoTablero = 'en-tratamiento' | 'riesgo-demora' | 'en-proceso';
type FiltroTablero = 'todos' | 'riesgo-demora' | 'en-tratamiento' | 'citas-hoy';

interface PacienteTablero {
  paciente: Paciente;
  estado: EstadoTablero;
  tieneCitaHoy: boolean;
}

interface MetricCardProps {
  active: boolean;
  icon: SymbolIconName;
  label: string;
  onClick: () => void;
  tone: 'primary' | 'error' | 'secondary' | 'tertiary';
  value: number;
}

const tiempoEnPaso: Record<Lang, Record<string, string>> = {
  es: {
    'ana-torres': '6 días',
    'maria-quispe': '14 días',
    'juana-radioterapia': '8 sesiones',
    'lucia-cuidadora': '112 días acumulados',
  },
  qu: {
    'ana-torres': '6 p’unchay',
    'maria-quispe': '14 p’unchay',
    'juana-radioterapia': '8 sesion',
    'lucia-cuidadora': '112 p’unchay huñusqa',
  },
};

function calcularEstado(paciente: Paciente): EstadoTablero {
  const pasosAvanzados = ['cirugia-oncologica', 'radioterapia', 'seguimiento'];
  const pasosCriticos = ['examenes-preoperatorios', 'programacion-tratamiento'];

  if (paciente.id === 'lucia-cuidadora') return 'riesgo-demora';
  if (pasosAvanzados.includes(paciente.pasoActualId)) return 'en-tratamiento';
  if (pasosCriticos.includes(paciente.pasoActualId)) return 'riesgo-demora';
  return 'en-proceso';
}

function normalizarTexto(valor: string) {
  return valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function tieneCitaHoy(paciente: Paciente) {
  if (!paciente.proximaCita) return false;

  const hoy = new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'long',
    timeZone: 'America/Lima',
    year: 'numeric',
  }).format(new Date());

  return normalizarTexto(paciente.proximaCita.fecha) === normalizarTexto(hoy);
}

const metricToneClasses = {
  primary: {
    active: 'border-primary bg-primary/5 ring-2 ring-primary/10',
    icon: 'bg-surface-container text-primary',
    label: 'text-on-surface-variant',
    value: 'text-on-surface',
  },
  error: {
    active: 'border-error bg-error-container/20 ring-2 ring-error/10',
    icon: 'bg-error-container text-error',
    label: 'text-error',
    value: 'text-error',
  },
  secondary: {
    active: 'border-secondary bg-secondary-container/10 ring-2 ring-secondary/10',
    icon: 'bg-secondary-container/30 text-secondary',
    label: 'text-on-surface-variant',
    value: 'text-on-surface',
  },
  tertiary: {
    active: 'border-tertiary bg-tertiary-fixed/40 ring-2 ring-tertiary/10',
    icon: 'bg-tertiary-fixed text-tertiary',
    label: 'text-on-surface-variant',
    value: 'text-on-surface',
  },
};

function MetricCard({ active, icon, label, onClick, tone, value }: MetricCardProps) {
  const toneClasses = metricToneClasses[tone];

  return (
    <button
      aria-pressed={active}
      className={`min-h-[124px] rounded-xl border bg-white p-4 text-left shadow-[0px_4px_20px_rgba(2,62,115,0.08)] transition-all hover:-translate-y-0.5 hover:shadow-[0px_8px_24px_rgba(2,62,115,0.12)] active:scale-[0.98] ${
        active ? toneClasses.active : 'border-outline-variant/20'
      }`}
      onClick={onClick}
      type="button"
    >
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <span className={`text-sm font-semibold uppercase leading-snug ${toneClasses.label}`}>{label}</span>
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${toneClasses.icon}`}>
            <SymbolIcon className="text-[22px]" name={icon} />
          </span>
        </div>
        <span className={`font-display-lg text-display-lg ${toneClasses.value}`}>{value}</span>
      </div>
    </button>
  );
}

export default function TableroPage() {
  const router = useRouter();
  const t = useI18n();
  const lang = useLang();
  const [filtroActivo, setFiltroActivo] = useState<FiltroTablero>('todos');
  const pacientes = useMemo(() => getPacientes(lang), [lang]);
  const rutaClinica = useMemo(() => getRutaClinica(lang), [lang]);

  const pacientesTablero = useMemo<PacienteTablero[]>(
    () =>
      pacientes.map((paciente) => ({
        estado: calcularEstado(paciente),
        paciente,
        tieneCitaHoy: tieneCitaHoy(paciente),
      })),
    [pacientes],
  );

  const conteos = useMemo(
    () => ({
      citasHoy: pacientesTablero.filter((item) => item.tieneCitaHoy).length,
      riesgoDemora: pacientesTablero.filter((item) => item.estado === 'riesgo-demora').length,
      todos: pacientesTablero.length,
      tratamientoActivo: pacientesTablero.filter((item) => item.estado === 'en-tratamiento').length,
    }),
    [pacientesTablero],
  );

  const pacientesFiltrados = useMemo(() => {
    if (filtroActivo === 'todos') return pacientesTablero;
    if (filtroActivo === 'citas-hoy') return pacientesTablero.filter((item) => item.tieneCitaHoy);
    return pacientesTablero.filter((item) => item.estado === filtroActivo);
  }, [filtroActivo, pacientesTablero]);

  const filtroActual =
    {
      'citas-hoy': t.citasHoy,
      'en-tratamiento': t.tratamientoActivo,
      'riesgo-demora': t.riesgoDemora,
      todos: t.totalPacientes,
    }[filtroActivo];

  const indicadoresPiloto = [
    { valor: t.indicadorEsperaValor, texto: t.indicadorEsperaTexto, icono: 'timer' },
    { valor: t.indicadorCirugiaValor, texto: t.indicadorCirugiaTexto, icono: 'surgical' },
    { valor: t.indicadorGineValor, texto: t.indicadorGineTexto, icono: 'person_alert' },
  ] as const;

  const criteriosPriorizacion = [t.criterioDias, t.criterioDocumentos, t.criterioRuta, t.criterioCita];

  return (
    <div className="bg-[#f8f9ff] text-on-background min-h-screen pb-32">
      <header className="fixed left-0 top-0 z-50 flex min-h-16 w-full items-center justify-between gap-2 bg-primary px-margin-mobile py-2 shadow-sm md:px-margin-desktop">
        <div className="flex min-w-0 items-center gap-3">
          <SymbolIcon className="text-primary-fixed" name="healing" />
          <span className="hidden font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary-fixed sm:inline md:font-headline-lg md:text-headline-lg">RutaIREN</span>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <div className="hidden md:flex gap-6 text-primary-fixed/80 font-label-lg mr-4">
            <span className="cursor-pointer hover:text-white transition-colors" onClick={() => router.push('/')}>{t.navRoute}</span>
            <span className="cursor-pointer hover:text-white transition-colors font-bold text-white">{t.navDashboard}</span>
            <span className="cursor-pointer hover:text-white transition-colors">{t.navCare}</span>
          </div>
          <nav aria-label={t.idioma}>
            <LangToggle />
          </nav>
          <SymbolIcon className="cursor-pointer text-primary-fixed" name="account_circle" />
        </div>
      </header>

      <main className="pt-24 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <button
          className="mb-4 min-h-[44px] text-sm font-medium text-primary transition-colors hover:text-secondary active:scale-[0.98]"
          onClick={() => router.push('/login-institucional')}
          type="button"
        >
          ← {t.volverAccesoInstitucional}
        </button>

        <section className="mb-stack-lg">
          <h1 className="font-display-lg text-display-lg text-primary mb-1">{t.tableroInstitucional}</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">{t.tableroDescripcion}</p>
        </section>

        <section className="mb-stack-lg grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-lg border border-outline-variant/20 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
            <div className="mb-4 flex items-start gap-3">
              <SymbolIcon className="text-secondary" name="monitoring" />
              <div>
                <h2 className="font-headline-md text-headline-md text-primary">{t.pilotoTitulo}</h2>
                <p className="mt-1 text-body-md font-body-md text-on-surface-variant">{t.pilotoDescripcion}</p>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {indicadoresPiloto.map((indicador) => (
                <article key={indicador.valor} className="rounded-lg bg-surface-container-low p-4">
                  <SymbolIcon className="text-secondary" name={indicador.icono} />
                  <p className="mt-2 text-2xl font-bold text-primary">{indicador.valor}</p>
                  <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{indicador.texto}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-outline-variant/20 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
            <h2 className="font-headline-md text-headline-md text-primary">{t.criterioTitulo}</h2>
            <ul className="mt-4 space-y-3">
              {criteriosPriorizacion.map((criterio) => (
                <li key={criterio} className="flex gap-3 rounded-lg bg-surface-container-low p-3 text-body-md font-body-md text-on-surface-variant">
                  <SymbolIcon className="text-secondary" name="rule" />
                  {criterio}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-gutter mb-stack-lg lg:grid-cols-4">
          <MetricCard
            active={filtroActivo === 'todos'}
            icon="group"
            label={t.totalPacientes}
            onClick={() => setFiltroActivo('todos')}
            tone="primary"
            value={conteos.todos}
          />
          <MetricCard
            active={filtroActivo === 'riesgo-demora'}
            icon="warning"
            label={t.riesgoDemora}
            onClick={() => setFiltroActivo('riesgo-demora')}
            tone="error"
            value={conteos.riesgoDemora}
          />
          <MetricCard
            active={filtroActivo === 'en-tratamiento'}
            icon="favorite"
            label={t.tratamientoActivo}
            onClick={() => setFiltroActivo('en-tratamiento')}
            tone="secondary"
            value={conteos.tratamientoActivo}
          />
          <MetricCard
            active={filtroActivo === 'citas-hoy'}
            icon="event"
            label={t.citasHoy}
            onClick={() => setFiltroActivo('citas-hoy')}
            tone="tertiary"
            value={conteos.citasHoy}
          />
        </section>

        <section className="flex flex-col gap-3 mb-stack-md sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary">{t.pacientesPrioritarios}</h2>
            <p className="text-label-sm font-label-sm text-on-surface-variant">
              {filtroActual} ({pacientesFiltrados.length})
            </p>
          </div>
          {filtroActivo !== 'todos' && (
            <button
              className="flex min-h-[40px] items-center justify-center gap-2 self-start rounded-full border border-outline px-3 py-1.5 text-label-sm font-label-sm text-on-surface-variant transition-colors hover:bg-surface-container sm:self-auto"
              onClick={() => setFiltroActivo('todos')}
              type="button"
            >
              <SymbolIcon className="text-[18px]" name="close" />
              {t.mostrarTodos}
            </button>
          )}
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {pacientesFiltrados.length === 0 ? (
            <div className="rounded-xl border border-dashed border-outline-variant/60 bg-white p-8 text-center shadow-[0px_4px_20px_rgba(2,62,115,0.06)] md:col-span-2">
              <SymbolIcon className="mb-3 text-4xl text-outline" name="event_busy" />
              <p className="font-headline-md text-headline-md text-on-surface">{t.sinPacientesFiltroTitulo}</p>
              <p className="mt-1 text-body-md font-body-md text-on-surface-variant">
                {t.sinPacientesFiltroTexto}
              </p>
            </div>
          ) : (
            pacientesFiltrados.map(({ paciente, estado, tieneCitaHoy }) => {
            const paso = rutaClinica.find((item) => item.id === paciente.pasoActualId);
            const tiempo = tiempoEnPaso[lang][paciente.id] ?? t.sinDato;
            const accionSugerida =
              estado === 'riesgo-demora'
                ? t.accionRiesgo
                : estado === 'en-tratamiento'
                  ? t.accionTratamiento
                  : t.accionProceso;

            let badgeWrapper = 'bg-surface-container text-on-surface-variant';
            let badgeIcon: SymbolIconName = 'check_circle';
            let badgeText = t.enProceso;
            let currentStepStyle = 'bg-surface-container rounded-lg p-3';
            let timeColor = 'text-on-surface-variant';

            if (estado === 'riesgo-demora') {
              badgeWrapper = 'bg-error-container/40 text-error';
              badgeIcon = 'error';
              badgeText = t.enRiesgo;
              currentStepStyle = 'bg-secondary-container/10 border border-secondary/10 rounded-lg p-3 shadow-[0_0_15px_rgba(15,174,191,0.2)]';
              timeColor = 'text-error font-bold';
            } else if (estado === 'en-tratamiento') {
              badgeWrapper = 'bg-surface-container text-on-surface-variant';
              badgeIcon = 'pending';
              badgeText = t.enTratamiento;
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
                              <SymbolIcon className="text-[10px] text-white" name="priority_high" />
                            </div>
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-headline-md text-headline-md text-on-surface">{paciente.nombre}</h3>
                        <p className="text-label-sm font-label-sm text-on-surface-variant">{paciente.edad} {t.anios} • {paciente.procedencia.split(',')[0]}</p>
                      </div>
                    </div>
                    <div className={`${badgeWrapper} px-3 py-1 rounded-full text-label-sm font-bold flex items-center gap-1`}>
                      <SymbolIcon className="text-[16px]" name={badgeIcon} />
                      {badgeText}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg border-t border-outline-variant/10 pt-4">
                    <div>
                      <p className="text-label-sm text-on-surface-variant font-label-sm uppercase mb-1">{t.pasoActualLabel}</p>
                      <div className={currentStepStyle}>
                        <p className={estado === 'riesgo-demora' ? 'text-secondary font-bold text-body-md' : 'text-on-surface font-bold text-body-md'}>
                          {paso?.titulo ?? paciente.pasoActualId}
                        </p>
                        <p className="text-on-surface-variant text-label-sm mt-1">{t.tiempoEnPaso}: <span className={timeColor}>{tiempo}</span></p>
                      </div>
                    </div>
                    {paciente.proximaCita && (
                      <div className="flex flex-col justify-end">
                        <p className="text-label-sm text-on-surface-variant font-label-sm uppercase mb-1">{t.tableroProximaCita}</p>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-on-surface font-semibold text-body-md">{paciente.proximaCita.fecha}</p>
                          {tieneCitaHoy && (
                            <span className="rounded-full bg-tertiary-fixed px-2 py-0.5 text-label-sm font-bold text-tertiary">
                              {t.hoy}
                            </span>
                          )}
                        </div>
                        <p className="text-on-surface-variant text-label-sm">{paciente.proximaCita.servicio.split('—')[0]}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 rounded-lg bg-surface-container-low p-3">
                    <p className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.accionSugerida}</p>
                    <p className="mt-1 text-body-md font-semibold text-on-surface">{accionSugerida}</p>
                  </div>
                </div>
                <button 
                  onClick={() => router.push(`/ruta/${paciente.id}`)}
                  className={`min-h-[44px] w-full ${estado === 'riesgo-demora' ? 'bg-secondary hover:bg-secondary/90' : 'bg-primary hover:bg-primary/95'} text-white font-bold py-3 flex items-center justify-center gap-2 transition-all active:scale-[0.99]`}
                  type="button"
                >
                  {t.verRuta}
                  <SymbolIcon className="text-[20px]" name="open_in_new" />
                </button>
              </div>
            );
            })
          )}
        </section>

        <section className="mt-stack-lg rounded-lg border border-outline-variant/20 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)]">
          <div className="flex gap-3">
            <SymbolIcon className="text-primary" name="verified_user" />
            <div>
              <h2 className="font-headline-md text-headline-md text-primary">{t.tableroEticaTitulo}</h2>
              <p className="mt-1 text-body-md font-body-md text-on-surface-variant">{t.tableroEticaTexto}</p>
            </div>
          </div>
        </section>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-margin-mobile py-2 pb-safe bg-surface border-t border-outline-variant/10 shadow-[0px_-4px_20px_rgba(2,62,115,0.08)]">
        <button className="flex min-h-[44px] flex-col items-center justify-center text-on-surface-variant group" onClick={() => router.push('/')} type="button">
          <SymbolIcon className="text-[24px]" name="route" />
          <span className="font-label-sm text-label-sm mt-1">{t.navRuta}</span>
        </button>
        <button className="flex min-h-[44px] flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 group" type="button">
          <SymbolIcon className="text-[24px]" name="dashboard" />
          <span className="font-label-sm text-label-sm mt-1">{t.navTablero}</span>
        </button>
        <button className="flex min-h-[44px] flex-col items-center justify-center text-on-surface-variant group" type="button">
          <SymbolIcon className="text-[24px]" name="medical_services" />
          <span className="font-label-sm text-label-sm mt-1">{t.navCuidado}</span>
        </button>
        <button className="flex min-h-[44px] flex-col items-center justify-center text-on-surface-variant group" type="button">
          <SymbolIcon className="text-[24px]" name="person" />
          <span className="font-label-sm text-label-sm mt-1">{t.navPerfil}</span>
        </button>
      </nav>
    </div>
  );
}
