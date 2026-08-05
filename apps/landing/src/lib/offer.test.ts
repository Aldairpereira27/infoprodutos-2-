import { describe, expect, it } from 'vitest';
import { formattedOfferPrice, offer } from './offer';

describe('configuracao comercial da landing page', () => {
  it('carrega o preco a partir do ambiente de teste', () => {
    expect(offer.price.amountInMinorUnits).toBe(590);
    expect(offer.price.currency).toBe('USD');
  });

  it('formata o preco para exibicao', () => {
    expect(formattedOfferPrice).toContain('5');
    expect(formattedOfferPrice).toContain('90');
  });
});
