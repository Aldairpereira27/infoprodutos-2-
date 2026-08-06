import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import '../lib/env';
import './globals.css';

export const metadata: Metadata = {
  title: 'El Secreto de la Insulina - Mi plan',
  description: '[PLACEHOLDER] Aplicativo de acompanhamento de 21 dias.',
  robots: {
    index: false,
    follow: false,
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
