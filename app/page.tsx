'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Header } from '@/components/Header';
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
    const paciente = pacientes.find((item) => item.dni === valorDni.trim());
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

  return (
    <>
      <Header />

      <main className="px-4 py-8 md:px-margin-desktop">
        <div className="mx-auto flex max-w-2xl flex-col gap-6">
          <section className="flex flex-col items-center text-center">
            <div className="relative mb-5 hidden h-24 w-24 items-center justify-center overflow-hidden rounded-[24px] bg-secondary-container shadow-inner md:flex">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              <span className="material-symbols-outlined relative z-10 text-5xl text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                healing
              </span>
            </div>
            <h1 className="mb-3 text-4xl font-extrabold text-primary md:text-5xl">{t.appName}</h1>
            <p className="text-base leading-relaxed text-on-surface-variant md:text-lg">{t.inicioDescripcion}</p>
          </section>

          <section className="rounded-2xl border border-secondary-fixed/20 bg-white p-4 tonal-elevation md:p-6">
            <div className="mb-4 flex items-start gap-2">
              <span className="material-symbols-outlined text-secondary-fixed-dim">lightbulb</span>
              <h2 className="text-lg font-bold text-on-surface">
                {t.modoDemoTitulo} <span className="font-normal text-on-surface-variant">{t.modoDemoPacientes}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {pacientes.map((paciente) => (
                <button
                  key={paciente.id}
                  className="group flex min-h-[72px] w-full items-center justify-between rounded-xl border border-outline-variant/30 bg-surface-container-low p-4 text-left transition-colors hover:bg-white active:scale-[0.99]"
                  onClick={() => seleccionarPaciente(paciente.dni, paciente.id)}
                  type="button"
                >
                  <span className="flex flex-col">
                    <span className="font-label-sm text-label-sm uppercase text-outline">DNI: {paciente.dni}</span>
                    <span className="font-body-md text-body-md font-semibold text-primary">{paciente.nombre}</span>
                  </span>
                  <span className="material-symbols-outlined text-outline-variant transition-opacity group-hover:opacity-100">arrow_forward_ios</span>
                </button>
              ))}
            </div>
          </section>

          <div className="h-px bg-outline-variant/40" />

          <section className="flex flex-col gap-3">
            <label className="text-base font-semibold text-on-surface-variant" htmlFor="dni">
              {t.loginTitulo}
            </label>
            <input
              className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-white px-4 py-3 text-base text-on-surface outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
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
              className="flex min-h-[44px] w-full items-center justify-center gap-3 rounded-xl bg-primary-container px-4 py-3 text-base font-bold text-white tonal-elevation transition-all hover:bg-primary-container/90 active:scale-[0.98]"
              onClick={() => irARutaPorDni(dni)}
              type="button"
            >
              <span>{t.loginBoton}</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            {error ? (
              <p className="text-red-600 text-sm mt-2" role="status">
                {error}
              </p>
            ) : null}
          </section>

        </div>
      </main>
    </>
  );
}
