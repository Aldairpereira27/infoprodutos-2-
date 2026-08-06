import type { AnalyticsAdapter } from '../adapter';

/** Adaptador nulo: nao faz nada. Util como padrao seguro em testes. */
export function createNoopAdapter(): AnalyticsAdapter {
  return {
    name: 'noop',
    track() {
      // intencionalmente vazio
    },
  };
}
