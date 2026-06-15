'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { Header } from '@/components/Header';
import { SymbolIcon } from '@/components/SymbolIcon';
import { getPacientes } from '@/lib/localized-data';
import { useI18n, useLang } from '@/lib/i18n';

export default function HomePage() {
  const [dni, setDni] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const t = useI18n();
  const lang = useLang();
  const pacientes = getPacientes(lang);

  function irARutaPorDni(valorDni: string) {
    const dniLimpio = valorDni.trim();
    if (dniLimpio.length < 8) {
      setError(t.loginDniIncompleto);
      return;
    }

    const paciente = pacientes.find((item) => item.dni === dniLimpio);
    if (paciente) {
      router.push(`/ruta/${paciente.id}`);
      return;
    }
    setError(t.loginError);
  }

  function seleccionarPaciente(dniPaciente: string, pacienteId: string) {
    setDni(dniPaciente);
    setError('');
    router.push(`/ruta/${pacienteId}`);
  }

  function ingresar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    irARutaPorDni(dni);
  }

  const datosClave = [
    { valor: t.datoEsperaValor, texto: t.datoEsperaTexto, icono: 'schedule' },
    { valor: t.datoContinuidadValor, texto: t.datoContinuidadTexto, icono: 'route' },
    { valor: t.datoSISValor, texto: t.datoSISTexto, icono: 'volunteer_activism' },
  ] as const;

  const cambiosPaciente = [
    { titulo: t.cambioMapaTitulo, texto: t.cambioMapaTexto, icono: 'map' },
    { titulo: t.cambioAvisosTitulo, texto: t.cambioAvisosTexto, icono: 'notifications_active' },
    { titulo: t.cambioAyudaTitulo, texto: t.cambioAyudaTexto, icono: 'support_agent' },
    { titulo: t.cambioPrivacidadTitulo, texto: t.cambioPrivacidadTexto, icono: 'shield_lock' },
  ] as const;

  return (
    <>
      <Header />

      <main className="px-4 py-6 md:px-margin-desktop md:py-10">
        <div className="mx-auto grid max-w-container-max-width gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <section className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 rounded-lg border border-outline-variant/30 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] md:p-7">
              <div className="flex items-start gap-4">
                <Image
                  alt={t.appIconAlt}
                  className="h-16 w-16 rounded-lg border border-secondary/20 bg-secondary-container/20 p-2"
                  height={64}
                  src="/icons/icon-192.png"
                  width={64}
                />
                <div className="min-w-0">
                  <p className="text-label-sm font-label-sm uppercase text-secondary">{t.inicioEyebrow}</p>
                  <h1 className="mt-1 text-3xl font-bold leading-tight text-primary md:text-5xl">{t.appName}</h1>
                  <p className="mt-2 text-lg font-semibold leading-snug text-on-surface">{t.inicioPromesa}</p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-on-surface-variant md:text-lg">{t.inicioDescripcion}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {datosClave.map((dato) => (
                  <article key={dato.valor} className="rounded-lg border border-outline-variant/30 bg-surface-container-low p-4">
                    <SymbolIcon className="text-secondary" name={dato.icono} />
                    <p className="mt-2 text-2xl font-bold text-primary">{dato.valor}</p>
                    <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{dato.texto}</p>
                  </article>
                ))}
              </div>
            </div>

            <section className="rounded-lg border border-outline-variant/30 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] md:p-6">
              <div className="mb-4 flex items-start gap-3">
                <SymbolIcon className="text-secondary-fixed-dim" name="lightbulb" />
                <div>
                  <h2 className="text-lg font-bold text-on-surface">{t.demoPerfilesTitulo}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{t.demoPerfilesDescripcion}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {pacientes.map((paciente) => (
                  <button
                    key={paciente.id}
                    className="group flex min-h-[76px] w-full items-center justify-between rounded-lg border border-outline-variant/30 bg-surface-container-low p-4 text-left transition-colors hover:bg-white active:scale-[0.99]"
                    onClick={() => seleccionarPaciente(paciente.dni, paciente.id)}
                    type="button"
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="text-label-sm font-label-sm uppercase text-outline">DNI: {paciente.dni}</span>
                      <span className="truncate text-body-md font-semibold text-primary">{paciente.nombre}</span>
                      <span className="truncate text-sm text-on-surface-variant">{paciente.descripcionBreve}</span>
                    </span>
                    <SymbolIcon className="shrink-0 text-outline-variant transition-colors group-hover:text-secondary" name="arrow_forward_ios" />
                  </button>
                ))}
              </div>
            </section>
          </section>

          <section className="flex flex-col gap-5 lg:sticky lg:top-6">
            <form className="rounded-lg border border-secondary-fixed/20 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] md:p-6" onSubmit={ingresar}>
              <div className="mb-5">
                <p className="text-label-sm font-label-sm uppercase text-secondary">{t.modoDemoTitulo}</p>
                <h2 className="mt-1 text-2xl font-bold text-primary">{t.panelLoginTitulo}</h2>
                <p className="mt-2 text-base leading-relaxed text-on-surface-variant">{t.panelLoginAyuda}</p>
              </div>
              <label className="text-base font-semibold text-on-surface-variant" htmlFor="dni">
                {t.loginTitulo}
              </label>
              <input
                aria-describedby={error ? 'dni-error' : undefined}
                className="mt-2 min-h-[48px] w-full rounded-lg border border-outline-variant bg-white px-4 py-3 text-base text-on-surface outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                id="dni"
                inputMode="numeric"
                maxLength={8}
                onChange={(event) => {
                  setDni(event.target.value.replace(/\D/g, '').slice(0, 8));
                  setError('');
                }}
                pattern="[0-9]*"
                placeholder={t.loginPlaceholder}
                type="tel"
                value={dni}
              />
              <button
                className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-3 rounded-lg bg-primary-container px-4 py-3 text-base font-bold text-white shadow-[0px_4px_20px_rgba(2,62,115,0.08)] transition-all hover:bg-primary-container/90 active:scale-[0.98]"
                type="submit"
              >
                <span>{t.loginBoton}</span>
                <SymbolIcon name="arrow_forward" />
              </button>
              {error ? (
                <p className="mt-3 text-sm text-error" id="dni-error" role="status">
                  {error}
                </p>
              ) : null}
            </form>

            <section className="rounded-lg border border-outline-variant/30 bg-white p-5 shadow-[0px_4px_20px_rgba(2,62,115,0.08)] md:p-6">
              <h2 className="text-xl font-bold text-primary">{t.cambiosTitulo}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {cambiosPaciente.map((item) => (
                  <article key={item.titulo} className="flex gap-3 rounded-lg bg-surface-container-low p-3">
                    <SymbolIcon className="mt-0.5 text-secondary" name={item.icono} />
                    <div>
                      <h3 className="font-semibold text-on-surface">{item.titulo}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{item.texto}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </section>
        </div>
      </main>
    </>
  );
}
