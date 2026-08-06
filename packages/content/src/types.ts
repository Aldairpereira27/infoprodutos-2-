import type { BonusId, JourneyDayNumber } from '@el-secreto/types';

/** Marca conteudo que ainda nao foi validado como copy final. */
export interface PlaceholderMeta {
  isPlaceholder: true;
}

export interface FaqItem extends PlaceholderMeta {
  id: string;
  question: string;
  answer: string;
}

export interface BonusContent extends PlaceholderMeta {
  id: BonusId;
  title: string;
  description: string;
}

export interface JourneyDayContent extends PlaceholderMeta {
  day: JourneyDayNumber;
  title: string;
  summary: string;
}

export interface LandingSectionContent extends PlaceholderMeta {
  id: string;
  heading: string;
  body: string;
}

export interface LandingPageContent {
  hero: LandingSectionContent;
  systemOverview: LandingSectionContent;
  benefits: LandingSectionContent;
  proof: LandingSectionContent;
  offer: LandingSectionContent;
  guarantee: LandingSectionContent;
  faq: FaqItem[];
  bonuses: BonusContent[];
  finalCta: LandingSectionContent;
}

export type TransactionalMessageId =
  'purchase_confirmation' | 'access_released' | 'day_reminder' | 'support_contact';

export interface TransactionalMessage extends PlaceholderMeta {
  id: TransactionalMessageId;
  subject: string;
  body: string;
}

export type LegalDocumentId =
  'terms_of_use' | 'privacy_policy' | 'refund_policy' | 'medical_disclaimer';

export interface LegalDocument extends PlaceholderMeta {
  id: LegalDocumentId;
  title: string;
  /**
   * Corpo do documento. Nesta fase contem apenas um placeholder com a marca
   * [VALIDAR COM RESPONSAVEL JURIDICO] - nao usar em producao sem revisao.
   */
  body: string;
  requiresLegalReview: true;
}
