import type { FaqItem, LandingPageContent } from './types';
import { bonuses } from './bonuses';

/**
 * Conteudo placeholder da landing page. Estrutura final para a etapa de
 * copywriting - todo texto aqui e neutro e nao deve ser publicado como
 * copy definitiva.
 */
const faq: FaqItem[] = [
  {
    id: 'faq-1',
    question: '[PLACEHOLDER] Como funciona el sistema de 21 dias?',
    answer: '[PLACEHOLDER] Respuesta breve explicando el funcionamiento general.',
    isPlaceholder: true,
  },
  {
    id: 'faq-2',
    question: '[PLACEHOLDER] Cuando recibo el acceso?',
    answer: '[PLACEHOLDER] Respuesta breve sobre la liberacion de acceso tras la compra.',
    isPlaceholder: true,
  },
  {
    id: 'faq-3',
    question: '[PLACEHOLDER] Necesito equipamiento especial?',
    answer: '[PLACEHOLDER] Respuesta breve sobre requisitos.',
    isPlaceholder: true,
  },
];

export const landingPageContent: LandingPageContent = {
  hero: {
    id: 'hero',
    heading: '[PLACEHOLDER] Titulo principal de la promesa',
    body: '[PLACEHOLDER] Subtitulo de apoyo a la promesa principal.',
    isPlaceholder: true,
  },
  systemOverview: {
    id: 'system-overview',
    heading: '[PLACEHOLDER] Un sistema guiado de 21 dias',
    body:
      '[PLACEHOLDER] Descripcion neutra del sistema: plan organizado, orientaciones, recetas, ' +
      'herramientas practicas, seguimiento de progreso, protocolos SOS y materiales complementarios.',
    isPlaceholder: true,
  },
  benefits: {
    id: 'benefits',
    heading: '[PLACEHOLDER] Beneficios',
    body: '[PLACEHOLDER] Lista de beneficios sera definida en la etapa de copywriting.',
    isPlaceholder: true,
  },
  proof: {
    id: 'proof',
    heading: '[PLACEHOLDER] Prueba social',
    body: '[PLACEHOLDER] Espacio reservado para testimonios y prueba social validada.',
    isPlaceholder: true,
  },
  offer: {
    id: 'offer',
    heading: '[PLACEHOLDER] La oferta',
    body: '[PLACEHOLDER] El precio se renderiza dinamicamente desde @el-secreto/config.',
    isPlaceholder: true,
  },
  guarantee: {
    id: 'guarantee',
    heading: '[PLACEHOLDER] Garantia',
    body: '[PLACEHOLDER] Texto de garantia sujeto a revision legal.',
    isPlaceholder: true,
  },
  faq,
  bonuses,
  finalCta: {
    id: 'final-cta',
    heading: '[PLACEHOLDER] Llamado a la accion final',
    body: '[PLACEHOLDER] Texto de apoyo antes del boton de compra.',
    isPlaceholder: true,
  },
};
