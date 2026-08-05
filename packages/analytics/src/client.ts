import type { AnalyticsAdapter } from './adapter';
import type { TrackingEvent } from './events';

/**
 * Orquestra o envio de um TrackingEvent para todos os adaptadores
 * registrados. Componentes de UI devem depender apenas deste client,
 * nunca chamar um adaptador de provedor diretamente.
 */
export class AnalyticsClient {
  private readonly adapters: AnalyticsAdapter[];
  private initialized = false;

  constructor(adapters: AnalyticsAdapter[] = []) {
    this.adapters = adapters;
  }

  async init(): Promise<void> {
    if (this.initialized) return;
    await Promise.all(this.adapters.map((adapter) => adapter.init?.()));
    this.initialized = true;
  }

  async track(event: TrackingEvent): Promise<void> {
    const enrichedEvent: TrackingEvent = {
      ...event,
      properties: {
        ...event.properties,
        occurredAt: event.properties.occurredAt ?? new Date().toISOString(),
      },
    } as TrackingEvent;

    await Promise.all(this.adapters.map((adapter) => adapter.track(enrichedEvent)));
  }
}
