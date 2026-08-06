import type { AnalyticsAdapter } from '../adapter';
import type { TrackingEvent } from '../events';

export interface MetaPixelAdapterOptions {
  pixelId: string;
}

/**
 * Adaptador simulado do Meta Pixel. Nenhuma chamada real ao SDK do Meta e
 * feita nesta fundacao - apenas registra a intencao. Ativar a integracao
 * real requer autorizacao explicita (ver docs/TRACKING_SPEC.md).
 */
export function createMetaPixelAdapter(options: MetaPixelAdapterOptions): AnalyticsAdapter {
  return {
    name: 'meta-pixel',
    track(event: TrackingEvent) {
      console.warn(
        `[analytics:meta-pixel:simulated] pixelId=${options.pixelId} event=${event.name}`,
      );
    },
  };
}
