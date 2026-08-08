import type { BrandAssets } from './types';

/**
 * Assets de marca servidos por `apps/landing/public`. As dimensoes sao as
 * reais dos arquivos - `next/image` precisa delas para reservar espaco e
 * evitar layout shift. Ver `apps/landing/public/README.md` para a origem
 * de cada arquivo.
 */
export const brandAssets: BrandAssets = {
  logo: {
    src: '/brand/logo-principal.webp',
    alt: 'El Secreto de la Insulina',
    width: 1541,
    height: 580,
  },
  symbol: {
    src: '/brand/simbolo.webp',
    alt: '',
    width: 436,
    height: 540,
  },
};
