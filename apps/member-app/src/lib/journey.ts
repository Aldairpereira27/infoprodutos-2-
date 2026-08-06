import type { JourneyDayNumber, JourneyProgress, MemberProfile } from '@el-secreto/types';

/**
 * Perfil e progresso fixos, usados apenas para renderizar a tela
 * placeholder do aplicativo. Autenticacao e persistencia reais ainda nao
 * existem nesta fundacao (ver docs/ROADMAP.md).
 */
export const placeholderMember: MemberProfile = {
  id: 'placeholder-member',
  email: 'placeholder@example.com',
  displayName: '[PLACEHOLDER]',
  locale: 'es-419',
  purchasedAt: new Date().toISOString(),
};

export function buildPlaceholderJourneyProgress(): JourneyProgress {
  const days = Array.from({ length: 21 }, (_, index) => {
    const day = (index + 1) as JourneyDayNumber;
    return {
      day,
      status: day === 1 ? ('in_progress' as const) : ('locked' as const),
    };
  });

  return {
    memberId: placeholderMember.id,
    currentDay: 1,
    days,
    startedAt: placeholderMember.purchasedAt,
  };
}
