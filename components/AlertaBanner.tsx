'use client';

import { Bell, Calendar, Clock, FileText, MapPin, Stethoscope } from 'lucide-react';
import type { Paciente } from '@/data/pacientes';
import { useI18n } from '@/lib/i18n';

interface AlertaBannerProps {
  proximaCita: Paciente['proximaCita'];
}

export function AlertaBanner({ proximaCita }: AlertaBannerProps) {
  const t = useI18n();

  if (!proximaCita) return null;

  return (
    <section className="mb-4 w-full max-w-lg rounded-xl border border-brand-celeste bg-brand-celeste/10 p-4" aria-labelledby="proxima-cita">
      <div className="mb-3 flex items-start gap-3">
        <Bell aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-brand-celeste" />
        <div>
          <h2 id="proxima-cita" className="text-lg font-bold text-brand-azul">
            {t.proximaCita}
          </h2>
          <p className="text-base text-slate-700">{proximaCita.servicio}</p>
        </div>
      </div>
      <div className="grid gap-2 text-base text-slate-700">
        <p className="flex items-start gap-2">
          <Calendar aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-azul" />
          <span>
            <strong>{t.citaFecha}:</strong> {proximaCita.fecha}
          </span>
        </p>
        <p className="flex items-start gap-2">
          <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-azul" />
          <span>
            <strong>{t.citaHora}:</strong> {proximaCita.hora}
          </span>
        </p>
        <p className="flex items-start gap-2">
          <Stethoscope aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-azul" />
          <span>
            <strong>{t.citaServicio}:</strong> {proximaCita.servicio}
          </span>
        </p>
        <p className="flex items-start gap-2">
          <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-azul" />
          <span>
            <strong>{t.citaUbicacion}:</strong> {proximaCita.ubicacion}
          </span>
        </p>
        <div className="flex items-start gap-2">
          <FileText aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-azul" />
          <div>
            <strong>{t.citaDocumentos}:</strong>
            <ul className="mt-1 list-disc pl-5">
              {proximaCita.documentos.map((documento) => (
                <li key={documento}>{documento}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-2 text-sm italic text-slate-500">{t.alertaWhatsapp}</p>
    </section>
  );
}
