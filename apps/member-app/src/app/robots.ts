import type { MetadataRoute } from 'next';

/** Aplicativo autenticado pos-compra - nunca deve ser indexado por buscadores. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      disallow: '/',
    },
  };
}
