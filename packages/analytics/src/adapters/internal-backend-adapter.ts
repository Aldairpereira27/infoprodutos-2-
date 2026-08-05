import type { AnalyticsAdapter } from '../adapter';
import type { TrackingEvent } from '../events';

export interface InternalBackendAdapterOptions {
  endpointUrl: string;
}

/**
 * Adaptador simulado para o backend proprio de analytics. Nenhuma
 * requisicao HTTP real e feita nesta fundacao - apenas registra a
 * intencao. A implementacao real depende da definicao do backend
 * (ver docs/ROADMAP.md).
 */
export function createInternalBackendAdapter(
  options: InternalBackendAdapterOptions,
): AnalyticsAdapter {
  return {
    name: 'internal-backend',
    track(event: TrackingEvent) {
      console.warn(
        `[analytics:internal-backend:simulated] endpoint=${options.endpointUrl} event=${event.name}`,
      );
    },
  };
}
