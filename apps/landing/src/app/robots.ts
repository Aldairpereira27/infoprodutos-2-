import type { MetadataRoute } from 'next';
import { env } from '../lib/env';

/**
 * Fora de producao a landing ainda tem copy placeholder (ver docs/ROADMAP.md,
 * Fase 1) - bloqueamos indexacao para nao vazar conteudo provisorio para
 * buscadores antes da revisao final.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction = env.NEXT_PUBLIC_APP_ENV === 'production';

  return {
    rules: {
      userAgent: '*',
      allow: isProduction ? '/' : undefined,
      disallow: isProduction ? undefined : '/',
    },
    sitemap: isProduction ? `${env.NEXT_PUBLIC_SITE_URL}/sitemap.xml` : undefined,
  };
}
