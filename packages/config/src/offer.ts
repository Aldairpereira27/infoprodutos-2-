import type { OfferConfig } from '@el-secreto/types';
import { offerConfigSchema, type SharedEnv } from '@el-secreto/validation';

/**
 * Campos comerciais que nao variam por ambiente e por isso nao precisam
 * de variavel de ambiente propria. Mantenha estes valores em um unico
 * lugar - nunca duplique preco, moeda ou URL de checkout em componentes.
 */
const OFFER_STATIC_FIELDS = {
  productName: 'El Secreto de la Insulina',
  productSlug: 'el-secreto-de-la-insulina',
  planDurationDays: 21,
  bonusCount: 6,
  // [VALIDAR COM RESPONSAVEL JURIDICO] prazo de garantia definitivo.
  guaranteeDays: 7,
} as const;

/**
 * Monta a configuracao comercial a partir das variaveis de ambiente ja
 * validadas. Funcao pura para facilitar testes - nao le process.env
 * diretamente.
 */
export function buildOfferConfig(env: SharedEnv): OfferConfig {
  const offer: OfferConfig = {
    ...OFFER_STATIC_FIELDS,
    price: {
      amountInMinorUnits: env.NEXT_PUBLIC_OFFER_PRICE_AMOUNT,
      currency: env.NEXT_PUBLIC_OFFER_CURRENCY as OfferConfig['price']['currency'],
    },
    checkoutUrl: env.NEXT_PUBLIC_CHECKOUT_URL,
  };

  return offerConfigSchema.parse(offer);
}

/** Formata o preco da oferta para exibicao (ex.: "US$ 5,90"). */
export function formatOfferPrice(offer: OfferConfig, locale = 'es-419'): string {
  const amount = offer.price.amountInMinorUnits / 100;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: offer.price.currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
