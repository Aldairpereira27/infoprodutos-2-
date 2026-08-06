import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { env } from '../lib/env';
import './globals.css';

const SITE_NAME = 'El Secreto de la Insulina';
const PLACEHOLDER_DESCRIPTION =
  '[PLACEHOLDER] Sistema guiado de 21 dias. Copy final pendiente de la etapa de copywriting.';

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: PLACEHOLDER_DESCRIPTION,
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
    title: SITE_NAME,
    description: PLACEHOLDER_DESCRIPTION,
  },
  twitter: {
    card: 'summary',
    title: SITE_NAME,
    description: PLACEHOLDER_DESCRIPTION,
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
