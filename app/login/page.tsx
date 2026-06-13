'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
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
    <div className="space-y-5">
      <button
        className="flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-3 text-sm font-medium text-brand-azul"
        onClick={() => router.push('/')}
        type="button"
      >
        <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        {t.volverInicio}
      </button>

      <section className="rounded-xl bg-white p-5 shadow-sm" aria-labelledby="login-title">
        <h1 id="login-title" className="text-2xl font-bold text-brand-azul">
          {t.loginTitulo}
        </h1>
        <p className="mt-2 text-base text-slate-600">{t.loginDemoHint}</p>
        <div className="mt-5 grid gap-3">
          <label className="text-sm font-semibold text-brand-dark" htmlFor="dni">
            DNI
          </label>
          <input
            className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900"
            id="dni"
            inputMode="numeric"
            onChange={(event) => {
              setDni(event.target.value.replace(/\D/g, '').slice(0, 8));
              setError(false);
            }}
            pattern="[0-9]*"
            placeholder={t.loginPlaceholder}
            type="tel"
            value={dni}
          />
          {error ? (
            <p className="text-sm font-medium text-red-600" role="status">
              {t.loginError}
            </p>
          ) : null}
          <button
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-azul px-4 py-3 text-base font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-400"
            disabled={dni.length < 8}
            onClick={continuar}
            type="button"
          >
            {t.loginBoton}
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
