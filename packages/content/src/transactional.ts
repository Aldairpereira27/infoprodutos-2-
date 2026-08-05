import type { TransactionalMessage } from './types';

/**
 * Placeholders para mensagens transacionais (email/notificacao). Textos
 * finais dependem do provedor de envio escolhido em uma fase futura.
 */
export const transactionalMessages: TransactionalMessage[] = [
  {
    id: 'purchase_confirmation',
    subject: '[PLACEHOLDER] Confirmacion de tu compra',
    body: '[PLACEHOLDER] Gracias por tu compra. Aqui tienes los proximos pasos.',
    isPlaceholder: true,
  },
  {
    id: 'access_released',
    subject: '[PLACEHOLDER] Tu acceso ya esta disponible',
    body: '[PLACEHOLDER] Ya puedes ingresar a tu plan de 21 dias.',
    isPlaceholder: true,
  },
  {
    id: 'day_reminder',
    subject: '[PLACEHOLDER] Continua tu jornada de hoy',
    body: '[PLACEHOLDER] Recordatorio neutro sobre el dia actual de la jornada.',
    isPlaceholder: true,
  },
  {
    id: 'support_contact',
    subject: '[PLACEHOLDER] Como podemos ayudarte',
    body: '[PLACEHOLDER] Informacion de contacto de soporte.',
    isPlaceholder: true,
  },
];
