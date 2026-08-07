/**
 * Tokens de oferta usados na copy da landing page.
 *
 * A copy precisa citar numeros que sao configuracao comercial (duracao do
 * plano, quantidade de bonus, prazo de garantia). Duplicar esses valores
 * dentro do texto faria a copy ficar desatualizada silenciosamente quando
 * `packages/config` mudasse. Por isso a copy usa tokens e o app resolve os
 * valores em tempo de render, a partir da configuracao ja validada.
 *
 * Preco, moeda e URL de checkout NAO entram aqui: continuam sendo
 * renderizados por componentes proprios (`PriceTag`, `CheckoutCta`).
 */
export interface OfferTokenValues {
  planDurationDays: number;
  bonusCount: number;
  guaranteeDays: number;
}

const TOKEN_PATTERN = /\{(planDurationDays|bonusCount|guaranteeDays)\}/g;

/** Substitui os tokens de oferta presentes em um texto de copy. */
export function applyOfferTokens(text: string, values: OfferTokenValues): string {
  return text.replace(TOKEN_PATTERN, (_match, token: keyof OfferTokenValues) =>
    String(values[token]),
  );
}
