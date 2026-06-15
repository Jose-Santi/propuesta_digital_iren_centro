import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';
import { ModeDemoBanner } from '@/components/ModeDemoBanner';
import { LangProvider } from '@/context/LangContext';

export const metadata: Metadata = {
  title: 'RutaIREN',
  description: 'RutaIREN - IREN Centro',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#023E73',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Questrial&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LangProvider>
          <ModeDemoBanner />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
