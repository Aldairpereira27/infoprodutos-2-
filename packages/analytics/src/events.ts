import type { AttributionParams, BonusId, JourneyDayNumber } from '@el-secreto/types';

/**
 * Nomes canonicos de evento. Esta e a lista definitiva - qualquer novo
 * evento deve ser adicionado aqui e documentado em docs/TRACKING_SPEC.md
 * antes de ser disparado em codigo.
 */
export const TRACKING_EVENT_NAMES = [
  'page_view',
  'landing_view',
  'offer_view',
  'checkout_click',
  'initiate_checkout',
  'purchase',
  'app_access',
  'day_started',
  'day_completed',
] as const;

export type TrackingEventName = (typeof TRACKING_EVENT_NAMES)[number];

/** Propriedades presentes em todo evento, independente do tipo. */
export interface BaseEventProperties {
  attribution?: AttributionParams;
  /** ISO 8601. Preenchido pelo AnalyticsClient se omitido. */
  occurredAt?: string;
}

export interface PageViewProperties extends BaseEventProperties {
  path: string;
}

export interface LandingViewProperties extends BaseEventProperties {
  path: string;
  variant?: string;
}

export interface OfferViewProperties extends BaseEventProperties {
  offerSlug: string;
}

export interface CheckoutClickProperties extends BaseEventProperties {
  offerSlug: string;
  ctaLocation: string;
}

export interface InitiateCheckoutProperties extends BaseEventProperties {
  offerSlug: string;
  priceAmountInMinorUnits: number;
  currency: string;
}

export interface PurchaseProperties extends BaseEventProperties {
  offerSlug: string;
  priceAmountInMinorUnits: number;
  currency: string;
  transactionId: string;
}

export interface AppAccessProperties extends BaseEventProperties {
  memberId: string;
}

export interface DayStartedProperties extends BaseEventProperties {
  memberId: string;
  day: JourneyDayNumber;
}

export interface DayCompletedProperties extends BaseEventProperties {
  memberId: string;
  day: JourneyDayNumber;
  bonusesUnlocked?: BonusId[];
}

/** Uniao discriminada de todos os eventos canonicos suportados. */
export type TrackingEvent =
  | { name: 'page_view'; properties: PageViewProperties }
  | { name: 'landing_view'; properties: LandingViewProperties }
  | { name: 'offer_view'; properties: OfferViewProperties }
  | { name: 'checkout_click'; properties: CheckoutClickProperties }
  | { name: 'initiate_checkout'; properties: InitiateCheckoutProperties }
  | { name: 'purchase'; properties: PurchaseProperties }
  | { name: 'app_access'; properties: AppAccessProperties }
  | { name: 'day_started'; properties: DayStartedProperties }
  | { name: 'day_completed'; properties: DayCompletedProperties };
