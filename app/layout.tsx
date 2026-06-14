import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@/app/globals.css';
import { ModeDemoBanner } from '@/components/ModeDemoBanner';
import { LangProvider } from '@/context/LangContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RutaIREN',
  description: 'Acompañamiento digital para pacientes oncológicas del IREN Centro',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#023E73',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        <LangProvider>
          <ModeDemoBanner />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
