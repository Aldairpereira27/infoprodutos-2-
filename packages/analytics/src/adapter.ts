import type { TrackingEvent } from './events';

/**
 * Contrato que todo adaptador de analytics deve implementar. Um adaptador
 * traduz um TrackingEvent canonico para a chamada especifica de um
 * provedor (Meta Pixel, GA, UTMify, backend proprio, etc.).
 *
 * Nesta fase apenas adaptadores simulados existem - nenhum pixel real e
 * ativado sem autorizacao explicita (ver docs/TRACKING_SPEC.md).
 */
export interface AnalyticsAdapter {
  /** Identificador curto do adaptador, usado em logs e diagnosticos. */
  readonly name: string;
  /** Chamado uma vez antes do primeiro evento. Pode ser um no-op. */
  init?(): void | Promise<void>;
  track(event: TrackingEvent): void | Promise<void>;
}
