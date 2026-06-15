'use client';

import { useState } from 'react';
import { SymbolIcon } from '@/components/SymbolIcon';
import type { Paciente } from '@/data/pacientes';
import { useI18n, useLang } from '@/lib/i18n';

interface PatientInfoButtonProps {
  paciente: Paciente;
}

const nivelDigitalLabels = {
  es: {
    alto: 'Alto',
    basico: 'Básico',
    intermedio: 'Intermedio',
    'muy-bajo': 'Muy bajo',
  },
  qu: {
    alto: 'Hatun',
    basico: 'Qallariy',
    intermedio: 'Chawpi',
    'muy-bajo': 'Ancha pisilla',
  },
};

export function PatientInfoButton({ paciente }: PatientInfoButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = useI18n();
  const lang = useLang();
  const nivelDigital = nivelDigitalLabels[lang][paciente.nivelDigital];
  const rol = paciente.rol === 'cuidadora' ? t.rolCuidadora : t.rolPaciente;

  return (
    <div className="relative">
      <button
        aria-expanded={isOpen}
        aria-label={t.verInformacionPaciente}
        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary active:scale-95"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <SymbolIcon name="account_circle" />
      </button>

      {isOpen && (
        <>
          <button
            aria-label={t.cerrar}
            className="fixed inset-0 z-40 cursor-default bg-transparent"
            onClick={() => setIsOpen(false)}
            type="button"
          />
          <section className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-outline-variant/40 bg-white text-left shadow-[0px_12px_32px_rgba(2,62,115,0.18)]">
            <div className="bg-primary px-4 py-3 text-white">
              <p className="font-label-sm text-label-sm uppercase text-primary-fixed">{t.informacionPaciente}</p>
              <h2 className="font-headline-md text-headline-md">{paciente.nombre}</h2>
            </div>
            <dl className="grid gap-3 p-4 text-body-md font-body-md">
              <div>
                <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">DNI</dt>
                <dd className="font-semibold text-on-surface">{paciente.dni}</dd>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.edad}</dt>
                  <dd className="font-semibold text-on-surface">{paciente.edad} {t.anios}</dd>
                </div>
                <div>
                  <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.fechaNacimiento}</dt>
                  <dd className="font-semibold text-on-surface">{paciente.fechaNacimiento}</dd>
                </div>
              </div>
              <div>
                <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.procedencia}</dt>
                <dd className="font-semibold text-on-surface">{paciente.procedencia}</dd>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.seguro}</dt>
                  <dd className="font-semibold text-on-surface">{paciente.seguro}</dd>
                </div>
                <div>
                  <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.rol}</dt>
                  <dd className="font-semibold text-on-surface">{rol}</dd>
                </div>
              </div>
              <div>
                <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.nivelDigital}</dt>
                <dd className="font-semibold text-on-surface">{nivelDigital}</dd>
              </div>
              <div>
                <dt className="text-label-sm font-label-sm uppercase text-on-surface-variant">{t.resumenPaciente}</dt>
                <dd className="text-on-surface-variant">{paciente.descripcionBreve}</dd>
              </div>
            </dl>
          </section>
        </>
      )}
    </div>
  );
}
