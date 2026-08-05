import type { AnalyticsAdapter } from '../adapter';
import type { TrackingEvent } from '../events';

/** Adaptador de desenvolvimento: imprime cada evento no console. */
export function createConsoleAdapter(): AnalyticsAdapter {
  return {
    name: 'console',
    track(event: TrackingEvent) {
      console.warn(`[analytics:console] ${event.name}`, event.properties);
    },
  };
}
