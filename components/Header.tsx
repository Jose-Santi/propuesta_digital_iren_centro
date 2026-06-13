import { HeartPulse } from 'lucide-react';
import { LangToggle } from '@/components/LangToggle';

interface HeaderProps {
  nombrePaciente?: string;
}

export function Header({ nombrePaciente }: HeaderProps) {
  return (
    <header className="bg-brand-azul px-4 text-white">
      <div className="mx-auto flex h-14 max-w-md items-center justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <HeartPulse aria-hidden="true" className="h-7 w-7 shrink-0" />
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight">RutaIREN</p>
            {nombrePaciente ? <p className="truncate text-sm leading-tight text-brand-light">{nombrePaciente}</p> : null}
          </div>
        </div>
        <nav aria-label="Idioma">
          <LangToggle />
        </nav>
      </div>
    </header>
  );
}
