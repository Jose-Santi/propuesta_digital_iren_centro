'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Header } from '@/components/Header';
import { SymbolIcon } from '@/components/SymbolIcon';
import { useI18n } from '@/lib/i18n';

const CREDENCIALES_DEMO = {
  usuario: 'admin@iren.gob.pe',
  contrasena: 'iren2026',
};

export default function LoginInstitucionalPage() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const t = useI18n();

  function ingresar() {
    if (usuario === CREDENCIALES_DEMO.usuario && contrasena === CREDENCIALES_DEMO.contrasena) {
      router.push('/tablero');
      return;
    }
    setError(t.credencialesError);
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header />

      <main className="mx-auto flex max-w-sm flex-col gap-5 px-4 py-8">
        <section>
          <h1 className="text-3xl font-bold text-primary">{t.loginInstitucionalTitulo}</h1>
          <p className="mt-2 text-base text-slate-600">{t.loginInstitucionalSubtitulo}</p>
        </section>

        <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-800">
          <p className="flex items-center gap-2 font-bold">
            <SymbolIcon className="text-[20px]" name="key" />
            {t.credencialesDemo}
          </p>
          <p className="mt-2 text-base">{t.usuarioDemo}: admin@iren.gob.pe</p>
          <p className="text-base">{t.contrasenaDemo}: iren2026</p>
        </section>

        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            ingresar();
          }}
        >
          <label className="text-base font-semibold text-slate-700" htmlFor="usuario">
            {t.usuarioCorreo}
          </label>
          <input
            className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-base outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            id="usuario"
            onChange={(event) => {
              setUsuario(event.target.value);
              setError('');
            }}
            type="email"
            value={usuario}
          />

          <label className="text-base font-semibold text-slate-700" htmlFor="contrasena">
            {t.contrasena}
          </label>
          <input
            className="min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-base outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            id="contrasena"
            onChange={(event) => {
              setContrasena(event.target.value);
              setError('');
            }}
            type="password"
            value={contrasena}
          />

          <button
            className="mt-2 min-h-[44px] w-full rounded-lg bg-primary-container px-4 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-primary active:scale-[0.98]"
            type="submit"
          >
            {t.ingresarTablero}
          </button>

          {error ? (
            <p className="text-sm text-red-600" role="status">
              {error}
            </p>
          ) : null}
        </form>

        <button
          className="min-h-[44px] self-start text-sm font-medium text-primary transition-colors hover:text-secondary active:scale-[0.98]"
          onClick={() => router.push('/')}
          type="button"
        >
          ← {t.volverInicio}
        </button>
      </main>
    </div>
  );
}
