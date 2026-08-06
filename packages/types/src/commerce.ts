/** Moedas suportadas nesta fundacao. Estenda conforme novos mercados forem validados. */
export type CurrencyCode = 'USD' | 'BRL' | 'MXN' | 'COP' | 'ARS' | 'CLP' | 'PEN';

/**
 * Valor monetario representado em unidades inteiras da menor fracao da moeda
 * (ex.: centavos) para evitar erros de ponto flutuante.
 */
export interface Money {
  amountInMinorUnits: number;
  currency: CurrencyCode;
}

/** Identificador estavel de cada bonus da oferta. */
export type BonusId = `bonus-${1 | 2 | 3 | 4 | 5 | 6}`;

/**
 * Configuracao comercial central da oferta. Fonte unica de verdade para
 * preco, moeda, checkout e metadados comerciais recorrentes.
 * Ver packages/config/src/offer.ts para a instancia concreta e validada.
 */
export interface OfferConfig {
  productName: string;
  productSlug: string;
  price: Money;
  checkoutUrl: string;
  planDurationDays: number;
  bonusCount: number;
  guaranteeDays: number;
}
