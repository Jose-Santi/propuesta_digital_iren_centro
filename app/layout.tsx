import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@/app/globals.css';
import { Header } from '@/components/Header';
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
      <body className={inter.className}>
        <LangProvider>
          <ModeDemoBanner />
          <Header />
          <main className="mx-auto max-w-md px-4 pb-8 pt-4">{children}</main>
        </LangProvider>
      </body>
    </html>
  );
}
