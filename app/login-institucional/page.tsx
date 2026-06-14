'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Header } from '@/components/Header';

const CREDENCIALES_DEMO = {
  usuario: 'admin@iren.gob.pe',
  contrasena: 'iren2026',
};

export default function LoginInstitucionalPage() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  function ingresar() {
    if (usuario === CREDENCIALES_DEMO.usuario && contrasena === CREDENCIALES_DEMO.contrasena) {
      router.push('/tablero');
      return;
    }
    setError('Credenciales incorrectas. Usa las credenciales de prueba indicadas arriba.');
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header />

      <main className="mx-auto flex max-w-sm flex-col gap-5 px-4 py-8">
        <section>
          <h1 className="text-3xl font-bold text-primary">Acceso institucional</h1>
          <p className="mt-2 text-base text-slate-600">Solo para personal del IREN Centro</p>
        </section>

        <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-800">
          <p className="font-bold">🔑 Credenciales de prueba (demo)</p>
          <p className="mt-2 text-base">Usuario: admin@iren.gob.pe</p>
          <p className="text-base">Contraseña: iren2026</p>
        </section>

        <section className="flex flex-col gap-3">
          <label className="text-base font-semibold text-slate-700" htmlFor="usuario">
            Usuario / correo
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
            Contraseña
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
            onClick={ingresar}
            type="button"
          >
            Ingresar al tablero
          </button>

          {error ? (
            <p className="text-sm text-red-600" role="status">
              {error}
            </p>
          ) : null}
        </section>

        <button
          className="min-h-[44px] self-start text-sm font-medium text-primary transition-colors hover:text-secondary active:scale-[0.98]"
          onClick={() => router.push('/')}
          type="button"
        >
          ← Volver al inicio
        </button>
      </main>
    </div>
  );
}
