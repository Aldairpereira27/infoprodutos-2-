import { describe, expect, it } from 'vitest';
import { offerConfigSchema } from './offer';

describe('offerConfigSchema', () => {
  const validOffer = {
    productName: 'El Secreto de la Insulina',
    productSlug: 'el-secreto-de-la-insulina',
    price: { amountInMinorUnits: 590, currency: 'USD' as const },
    checkoutUrl: 'https://checkout.example.com/el-secreto-de-la-insulina',
    planDurationDays: 21,
    bonusCount: 6,
    guaranteeDays: 7,
  };

  it('aceita uma configuracao comercial valida', () => {
    expect(() => offerConfigSchema.parse(validOffer)).not.toThrow();
  });

  it('rejeita preco nao positivo', () => {
    const invalid = { ...validOffer, price: { amountInMinorUnits: 0, currency: 'USD' as const } };
    expect(() => offerConfigSchema.parse(invalid)).toThrow();
  });

  it('rejeita productSlug com caracteres invalidos', () => {
    const invalid = { ...validOffer, productSlug: 'El Secreto!!' };
    expect(() => offerConfigSchema.parse(invalid)).toThrow();
  });

  it('rejeita checkoutUrl que nao seja uma URL valida', () => {
    const invalid = { ...validOffer, checkoutUrl: 'not-a-url' };
    expect(() => offerConfigSchema.parse(invalid)).toThrow();
  });
});
