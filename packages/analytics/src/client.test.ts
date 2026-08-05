import { describe, expect, it, vi } from 'vitest';
import { AnalyticsClient } from './client';
import type { AnalyticsAdapter } from './adapter';
import type { TrackingEvent } from './events';

function createSpyAdapter(name: string): {
  adapter: AnalyticsAdapter;
  track: ReturnType<typeof vi.fn>;
} {
  const track = vi.fn();
  return { adapter: { name, track }, track };
}

describe('AnalyticsClient', () => {
  it('encaminha um evento para todos os adaptadores registrados', async () => {
    const spyA = createSpyAdapter('a');
    const spyB = createSpyAdapter('b');
    const client = new AnalyticsClient([spyA.adapter, spyB.adapter]);

    const event: TrackingEvent = { name: 'page_view', properties: { path: '/' } };
    await client.track(event);

    expect(spyA.track).toHaveBeenCalledTimes(1);
    expect(spyB.track).toHaveBeenCalledTimes(1);
  });

  it('preenche occurredAt automaticamente quando ausente', async () => {
    const spy = createSpyAdapter('a');
    const client = new AnalyticsClient([spy.adapter]);

    await client.track({ name: 'page_view', properties: { path: '/' } });

    const [sentEvent] = spy.track.mock.calls[0] as [TrackingEvent];
    expect(sentEvent.properties.occurredAt).toBeDefined();
  });

  it('nao sobrescreve occurredAt quando ja informado', async () => {
    const spy = createSpyAdapter('a');
    const client = new AnalyticsClient([spy.adapter]);
    const fixedDate = '2026-01-01T00:00:00.000Z';

    await client.track({ name: 'page_view', properties: { path: '/', occurredAt: fixedDate } });

    const [sentEvent] = spy.track.mock.calls[0] as [TrackingEvent];
    expect(sentEvent.properties.occurredAt).toBe(fixedDate);
  });

  it('chama init em todos os adaptadores apenas uma vez', async () => {
    const init = vi.fn();
    const client = new AnalyticsClient([{ name: 'a', init, track: vi.fn() }]);

    await client.init();
    await client.init();

    expect(init).toHaveBeenCalledTimes(1);
  });
});
