'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { pacientes } from '@/data/pacientes';
import { useI18n } from '@/lib/i18n';

export default function LoginPage() {
  const [dni, setDni] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();
  const t = useI18n();

  function continuar() {
    const paciente = pacientes.find((item) => item.dni === dni.trim());
    if (!paciente) {
      setError(true);
      return;
    }
    router.push(`/ruta/${paciente.id}`);
  }

  return (
    <div className="min-h-screen flex flex-col text-on-surface">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile h-16 bg-surface shadow-sm">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl" data-icon="healing">healing</span>
          <span className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">RutalREN</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="font-label-lg text-primary hover:bg-surface-container-low px-3 py-1 rounded transition-colors">ES</button>
          <span className="material-symbols-outlined text-on-surface-variant" data-icon="account_circle">account_circle</span>
        </div>
      </header>

      <main className="flex-grow pt-24 pb-12 px-margin-mobile max-w-lg mx-auto w-full">
        <button 
          onClick={() => router.push('/')}
          className="inline-flex items-center gap-2 text-primary hover:text-on-primary-fixed-variant transition-all mb-12 group"
        >
          <span className="material-symbols-outlined group-active:-translate-x-1 transition-transform">arrow_back</span>
          <span className="font-label-lg text-label-lg">{t.volverInicio}</span>
        </button>

        <div className="space-y-stack-lg">
          <section>
            <h1 className="font-display-lg text-display-lg text-primary mb-stack-sm">{t.loginTitulo}</h1>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {t.loginDemoHint}
            </p>
          </section>

          <div className="bg-white p-6 rounded-xl tonal-elevation space-y-6">
            <div className="space-y-2">
              <label className="font-label-lg text-label-lg text-on-surface-variant" htmlFor="dni">
                Número de DNI
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">badge</span>
                <input 
                  className={`w-full h-14 pl-12 pr-4 bg-white border ${error ? 'border-error' : 'border-outline-variant'} rounded-xl font-body-md text-body-md transition-all focus:ring-0 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20`}
                  id="dni" 
                  inputMode="numeric"
                  onChange={(event) => {
                    setDni(event.target.value.replace(/\D/g, '').slice(0, 8));
                    setError(false);
                  }}
                  pattern="[0-9]*"
                  placeholder={t.loginPlaceholder}
                  type="text"
                  value={dni}
                />
              </div>
              {error && (
                <p className="text-sm font-medium text-error mt-2" role="status">
                  {t.loginError}
                </p>
              )}
            </div>
            <button 
              className="w-full bg-primary-container text-white h-14 rounded-xl flex items-center justify-center gap-2 font-label-lg text-label-lg hover:brightness-110 active:scale-[0.98] transition-all tonal-elevation disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={dni.length < 8}
              onClick={continuar}
            >
              {t.loginBoton}
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-gutter mt-12">
            <div className="bg-surface-container-low border border-primary/5 p-5 rounded-xl flex items-start gap-4">
              <div className="bg-primary/10 p-2 rounded-lg">
                <span className="material-symbols-outlined text-primary">security</span>
              </div>
              <div>
                <h3 className="font-label-lg text-label-lg text-primary">Acceso Seguro</h3>
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">Tus datos médicos están encriptados y protegidos bajo los más altos estándares de seguridad institucional.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-auto px-margin-mobile py-8 flex flex-col items-center gap-4 text-center">
        <div className="flex gap-6">
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacidad</a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Soporte</a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Términos</a>
        </div>
        <p className="font-label-sm text-label-sm text-outline-variant">© 2024 RutalREN Oncology Care. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
