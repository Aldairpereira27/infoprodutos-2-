import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { brandAssets, landingPageContent } from '@el-secreto/content';
import type { ContentImage } from '@el-secreto/content';

const PUBLIC_DIR = join(process.cwd(), 'public');

const referencedImages: ContentImage[] = [
  ...Object.values(brandAssets),
  landingPageContent.heroImage,
  landingPageContent.offerImage,
  ...landingPageContent.proofStories.map((story) => story.image),
];

describe('assets referenciados pela landing', () => {
  it('todos os arquivos existem em public/', () => {
    for (const image of referencedImages) {
      expect(image.src.startsWith('/')).toBe(true);
      expect(existsSync(join(PUBLIC_DIR, image.src)), `arquivo ausente: ${image.src}`).toBe(true);
    }
  });

  it('todas as imagens declaram dimensoes reais, para evitar layout shift', () => {
    for (const image of referencedImages) {
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
    }
  });

  it('imagens informativas tem texto alternativo; so o simbolo decorativo e vazio', () => {
    expect(brandAssets.symbol.alt).toBe('');

    const informative = referencedImages.filter((image) => image !== brandAssets.symbol);
    for (const image of informative) {
      expect(image.alt.length).toBeGreaterThan(0);
    }
  });
});
