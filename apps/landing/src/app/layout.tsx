import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { env } from '../lib/env';
import './globals.css';

const SITE_NAME = 'El Secreto de la Insulina';
const PAGE_TITLE = `${SITE_NAME} — El ciclo de Pico y Rebote`;
/**
 * Copy real da Fase 1. Mantida curta o suficiente para nao ser truncada em
 * resultados de busca e sem qualquer promessa de resultado.
 */
const SITE_DESCRIPTION =
  'Una secuencia práctica de 21 días para organizar mejor tus comidas cuando aparecen el ' +
  'hambre o los antojos. Contenido educativo: no sustituye atención médica ni nutricional.';

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: PAGE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: env.NEXT_PUBLIC_APP_ENV === 'production',
    follow: env.NEXT_PUBLIC_APP_ENV === 'production',
  },
  openGraph: {
    type: 'website',
    locale: 'es_419',
    url: '/',
    siteName: SITE_NAME,
    title: PAGE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary',
    title: PAGE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-419">
      <body>{children}</body>
    </html>
  );
}
