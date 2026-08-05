import type { LegalDocument } from './types';

const LEGAL_PLACEHOLDER_BODY =
  '[PLACEHOLDER] [VALIDAR COM RESPONSAVEL JURIDICO] Este documento ainda nao foi redigido ' +
  'ou revisado. Nao publicar nem usar em producao sem validacao juridica.';

/**
 * Documentos legais e avisos obrigatorios. Nenhum texto aqui e definitivo -
 * todos exigem revisao juridica antes da publicacao (ver docs/SECURITY.md
 * e a secao de compliance em docs/PRODUCT_REQUIREMENTS.md).
 */
export const legalDocuments: LegalDocument[] = [
  {
    id: 'terms_of_use',
    title: '[PLACEHOLDER] Terminos de Uso',
    body: LEGAL_PLACEHOLDER_BODY,
    isPlaceholder: true,
    requiresLegalReview: true,
  },
  {
    id: 'privacy_policy',
    title: '[PLACEHOLDER] Politica de Privacidad',
    body: LEGAL_PLACEHOLDER_BODY,
    isPlaceholder: true,
    requiresLegalReview: true,
  },
  {
    id: 'refund_policy',
    title: '[PLACEHOLDER] Politica de Reembolso',
    body: LEGAL_PLACEHOLDER_BODY,
    isPlaceholder: true,
    requiresLegalReview: true,
  },
  {
    id: 'medical_disclaimer',
    title: '[PLACEHOLDER] Aviso Educacional y de No Sustitucion Medica',
    body:
      '[PLACEHOLDER] [VALIDAR COM RESPONSAVEL JURIDICO] Este producto tiene fines educativos y ' +
      'no constituye diagnostico, tratamiento ni cura de ninguna enfermedad. No sustituye la ' +
      'consulta con un medico o nutricionista. Consulta a un profesional de salud antes de ' +
      'iniciar cualquier cambio alimentario.',
    isPlaceholder: true,
    requiresLegalReview: true,
  },
];
