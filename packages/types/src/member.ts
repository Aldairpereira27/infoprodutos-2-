/**
 * Perfil minimo de membro. Autenticacao real e persistencia ainda nao
 * fazem parte desta fundacao (ver docs/ROADMAP.md); este tipo existe para
 * que a UI do aplicativo possa ser construida contra um contrato estavel.
 */
export interface MemberProfile {
  id: string;
  email: string;
  displayName?: string;
  locale: string;
  /** ISO 8601. */
  purchasedAt: string;
}
