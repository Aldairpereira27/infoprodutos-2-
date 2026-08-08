import type { BonusId, JourneyDayNumber } from '@el-secreto/types';

/**
 * Marca conteudo que ainda nao foi validado como copy final.
 * `false` indica copy real, aprovada pelo responsavel pelo projeto.
 */
export interface PlaceholderMeta {
  isPlaceholder: boolean;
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
  /**
   * Corpo da secao. Pode conter tokens de oferta (ex.: `{guaranteeDays}`)
   * resolvidos em tempo de render por `applyOfferTokens` - ver `tokens.ts`.
   */
  body: string;
  /** Rotulo do botao de checkout, quando a secao possui CTA. */
  ctaLabel?: string;
}

/** Imagem servida a partir de `apps/landing/public`. */
export interface ContentImage {
  /** Caminho absoluto a partir da raiz publica (ex.: `/brand/logo.webp`). */
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Evolucao individual compartilhada por uma participante. Nunca uma
 * citacao textual: as paginas de origem trazem apenas imagens de
 * antes/depois, entao inventar uma frase seria fabricar depoimento.
 */
export interface ProofStory extends PlaceholderMeta {
  id: string;
  name: string;
  age: number;
  location: string;
  image: ContentImage;
  /** Legenda exibida sob a imagem, sempre marcando o caso como individual. */
  caption: string;
}

export interface LandingPageContent {
  hero: LandingSectionContent;
  heroImage: ContentImage;
  /** Assinatura editorial exibida junto da imagem do hero. */
  heroImageCaption: string;
  systemOverview: LandingSectionContent;
  benefits: LandingSectionContent;
  bonusesSection: LandingSectionContent;
  proof: LandingSectionContent;
  proofStories: ProofStory[];
  offer: LandingSectionContent;
  offerImage: ContentImage;
  guarantee: LandingSectionContent;
  faqSection: LandingSectionContent;
  faq: FaqItem[];
  bonuses: BonusContent[];
  finalCta: LandingSectionContent;
}

export interface BrandAssets {
  logo: ContentImage;
  symbol: ContentImage;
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
