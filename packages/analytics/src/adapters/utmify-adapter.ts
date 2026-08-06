import type { AnalyticsAdapter } from '../adapter';
import type { TrackingEvent } from '../events';

export interface UtmifyAdapterOptions {
  apiToken: string;
}

/**
 * Adaptador simulado da UTMify. Nenhuma chamada real de API e feita nesta
 * fundacao - apenas registra a intencao. Ativar a integracao real requer
 * autorizacao explicita (ver docs/TRACKING_SPEC.md).
 */
export function createUtmifyAdapter(options: UtmifyAdapterOptions): AnalyticsAdapter {
  return {
    name: 'utmify',
    track(event: TrackingEvent) {
      const hasToken = options.apiToken.length > 0;
      console.warn(`[analytics:utmify:simulated] tokenConfigured=${hasToken} event=${event.name}`);
    },
  };
}
