import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';
import { ModeDemoBanner } from '@/components/ModeDemoBanner';
import { LangProvider } from '@/context/LangContext';

export const metadata: Metadata = {
  title: 'RutaIREN',
  description: 'RutaIREN acompaña a pacientes con cáncer de cuello uterino durante su ruta de atención en IREN Centro.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#023E73',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <LangProvider>
          <ModeDemoBanner />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
