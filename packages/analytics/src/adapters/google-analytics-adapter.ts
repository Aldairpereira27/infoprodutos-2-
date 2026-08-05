import type { AnalyticsAdapter } from '../adapter';
import type { TrackingEvent } from '../events';

export interface GoogleAnalyticsAdapterOptions {
  measurementId: string;
}

/**
 * Adaptador simulado do Google Analytics. Nenhuma chamada real ao gtag.js
 * e feita nesta fundacao - apenas registra a intencao. Ativar a integracao
 * real requer autorizacao explicita (ver docs/TRACKING_SPEC.md).
 */
export function createGoogleAnalyticsAdapter(
  options: GoogleAnalyticsAdapterOptions,
): AnalyticsAdapter {
  return {
    name: 'google-analytics',
    track(event: TrackingEvent) {
      console.warn(
        `[analytics:google-analytics:simulated] measurementId=${options.measurementId} event=${event.name}`,
      );
    },
  };
}
