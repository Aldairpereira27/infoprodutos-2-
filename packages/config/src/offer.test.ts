import { describe, expect, it } from 'vitest';
import { buildOfferConfig, formatOfferPrice } from './offer';
import type { SharedEnv } from '@el-secreto/validation';

const baseEnv: SharedEnv = {
  NEXT_PUBLIC_APP_ENV: 'development',
  NEXT_PUBLIC_SITE_URL: 'http://localhost:3000',
  NEXT_PUBLIC_MEMBER_APP_URL: 'http://localhost:3001',
  NEXT_PUBLIC_DEFAULT_LOCALE: 'es-419',
  NEXT_PUBLIC_CHECKOUT_URL: 'https://checkout.example.com/el-secreto-de-la-insulina',
  NEXT_PUBLIC_OFFER_PRICE_AMOUNT: 590,
  NEXT_PUBLIC_OFFER_CURRENCY: 'USD',
  NEXT_PUBLIC_ANALYTICS_DEBUG: false,
};

describe('buildOfferConfig', () => {
  it('monta uma configuracao comercial valida a partir do ambiente', () => {
    const offer = buildOfferConfig(baseEnv);

    expect(offer.productSlug).toBe('el-secreto-de-la-insulina');
    expect(offer.price).toEqual({ amountInMinorUnits: 590, currency: 'USD' });
    expect(offer.checkoutUrl).toBe(baseEnv.NEXT_PUBLIC_CHECKOUT_URL);
    expect(offer.planDurationDays).toBe(21);
    expect(offer.bonusCount).toBe(6);
  });

  it('nunca duplica o preco manualmente - reflete o valor do ambiente', () => {
    const offer = buildOfferConfig({ ...baseEnv, NEXT_PUBLIC_OFFER_PRICE_AMOUNT: 1990 });

    expect(offer.price.amountInMinorUnits).toBe(1990);
  });
});

describe('formatOfferPrice', () => {
  it('formata o preco em dolares para exibicao', () => {
    const offer = buildOfferConfig(baseEnv);

    expect(formatOfferPrice(offer, 'en-US')).toBe('$5.90');
  });
});
