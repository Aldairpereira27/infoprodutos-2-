import { describe, expect, it } from 'vitest';
import { bonuses, journeyDaysContent, landingPageContent, legalDocuments } from './index';

describe('content package placeholders', () => {
  it('expoe exatamente 6 bonus, conforme a oferta comercial', () => {
    expect(bonuses).toHaveLength(6);
  });

  it('expoe exatamente 21 dias de jornada', () => {
    expect(journeyDaysContent).toHaveLength(21);
    expect(journeyDaysContent[0]?.day).toBe(1);
    expect(journeyDaysContent[20]?.day).toBe(21);
  });

  it('marca todo conteudo da landing page como placeholder', () => {
    expect(landingPageContent.hero.isPlaceholder).toBe(true);
    expect(landingPageContent.offer.isPlaceholder).toBe(true);
  });

  it('exige revisao juridica em todos os documentos legais', () => {
    for (const doc of legalDocuments) {
      expect(doc.requiresLegalReview).toBe(true);
      expect(doc.body).toContain('VALIDAR COM RESPONSAVEL JURIDICO');
    }
  });
});
