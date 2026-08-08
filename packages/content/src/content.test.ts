import { describe, expect, it } from 'vitest';
import {
  applyOfferTokens,
  bonuses,
  journeyDaysContent,
  landingPageContent,
  legalDocuments,
} from './index';

const landingSections = [
  landingPageContent.hero,
  landingPageContent.systemOverview,
  landingPageContent.benefits,
  landingPageContent.bonusesSection,
  landingPageContent.proof,
  landingPageContent.offer,
  landingPageContent.guarantee,
  landingPageContent.faqSection,
  landingPageContent.finalCta,
];

/** Texto renderizado na landing: secoes, bonus e FAQ. */
const landingTexts = [
  ...landingSections.flatMap((section) => [section.heading, section.body, section.ctaLabel ?? '']),
  ...bonuses.flatMap((bonus) => [bonus.title, bonus.description]),
  ...landingPageContent.faq.flatMap((item) => [item.question, item.answer]),
];

describe('content package - landing', () => {
  it('expoe exatamente 6 bonus, conforme a oferta comercial', () => {
    expect(bonuses).toHaveLength(6);
  });

  it('expoe exatamente 21 dias de jornada', () => {
    expect(journeyDaysContent).toHaveLength(21);
    expect(journeyDaysContent[0]?.day).toBe(1);
    expect(journeyDaysContent[20]?.day).toBe(21);
  });

  it('nao contem mais placeholders de copy na landing nem nos bonus', () => {
    for (const text of landingTexts) {
      expect(text).not.toContain('[PLACEHOLDER]');
    }
    expect(landingPageContent.hero.isPlaceholder).toBe(false);
    expect(landingPageContent.offer.isPlaceholder).toBe(false);
    expect(bonuses.every((bonus) => bonus.isPlaceholder === false)).toBe(true);
  });

  it('mantem a garantia marcada para revisao juridica', () => {
    const guaranteeFaq = landingPageContent.faq.find((item) => item.id === 'faq-garantia');

    expect(landingPageContent.guarantee.isPlaceholder).toBe(true);
    expect(landingPageContent.guarantee.body).toContain('VALIDAR COM RESPONSAVEL JURIDICO');
    expect(guaranteeFaq?.isPlaceholder).toBe(true);
    expect(guaranteeFaq?.answer).toContain('VALIDAR COM RESPONSAVEL JURIDICO');
  });

  it('nao duplica preco nem URL de checkout dentro da copy', () => {
    for (const text of landingTexts) {
      expect(text).not.toMatch(/US\$|\bUSD\b|https?:\/\//);
    }
  });

  it('nao promete cura, diagnostico, tratamento nem resultado garantido', () => {
    const forbidden =
      /\b(cura|curar|diagn[oó]stic|tratamiento garantizado|resultado garantizado|garantizamos)\b/i;

    for (const text of landingTexts) {
      // "no sustituye ... diagnostico" e permitido: e um aviso, nao uma promessa.
      if (/\bno sustituye\b/i.test(text)) continue;
      expect(text).not.toMatch(forbidden);
    }
  });

  it('marca toda evolucao individual como resultado nao tipico', () => {
    expect(landingPageContent.proofStories.length).toBeGreaterThan(0);

    for (const story of landingPageContent.proofStories) {
      expect(story.caption).toMatch(/individual|pueden variar/i);

      // Se a legenda cita "garantizado", tem que ser para negar.
      if (/garantizad/i.test(story.caption)) {
        expect(story.caption).toMatch(/\bno\b/i);
      }
    }
  });

  it('exige revisao juridica em todos os documentos legais', () => {
    for (const doc of legalDocuments) {
      expect(doc.requiresLegalReview).toBe(true);
      expect(doc.body).toContain('VALIDAR COM RESPONSAVEL JURIDICO');
    }
  });
});

describe('applyOfferTokens', () => {
  const values = { planDurationDays: 21, bonusCount: 6, guaranteeDays: 7 };

  it('substitui todos os tokens conhecidos', () => {
    expect(applyOfferTokens('{planDurationDays}/{bonusCount}/{guaranteeDays}', values)).toBe(
      '21/6/7',
    );
  });

  it('ignora tokens desconhecidos', () => {
    expect(applyOfferTokens('{price} fijo', values)).toBe('{price} fijo');
  });

  it('resolve todos os tokens presentes na copy da landing', () => {
    for (const text of landingTexts) {
      expect(applyOfferTokens(text, values)).not.toMatch(/\{[a-zA-Z]+\}/);
    }
  });
});
