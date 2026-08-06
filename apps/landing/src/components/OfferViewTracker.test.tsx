import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { OfferViewTracker } from './OfferViewTracker';
import { analyticsClient } from '../lib/analytics';

type ObserverCallback = (entries: Pick<IntersectionObserverEntry, 'isIntersecting'>[]) => void;

describe('OfferViewTracker', () => {
  let observerCallback: ObserverCallback | undefined;
  let disconnectMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    disconnectMock = vi.fn();
    observerCallback = undefined;

    class MockIntersectionObserver {
      constructor(callback: ObserverCallback) {
        observerCallback = callback;
      }
      observe = vi.fn();
      disconnect = disconnectMock;
      unobserve = vi.fn();
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('dispara offer_view uma unica vez quando a secao entra em viewport', () => {
    const trackSpy = vi.spyOn(analyticsClient, 'track').mockResolvedValue(undefined);
    document.body.innerHTML = '<div id="offer-section"></div>';

    render(<OfferViewTracker offerSlug="el-secreto-de-la-insulina" targetId="offer-section" />);

    expect(observerCallback).toBeDefined();

    observerCallback?.([{ isIntersecting: true } as IntersectionObserverEntry]);
    observerCallback?.([{ isIntersecting: true } as IntersectionObserverEntry]);

    expect(trackSpy).toHaveBeenCalledTimes(1);
    expect(trackSpy).toHaveBeenCalledWith({
      name: 'offer_view',
      properties: { offerSlug: 'el-secreto-de-la-insulina', attribution: expect.any(Object) },
    });
    expect(disconnectMock).toHaveBeenCalledTimes(1);
  });

  it('nao dispara nada quando a secao alvo nao existe no DOM', () => {
    const trackSpy = vi.spyOn(analyticsClient, 'track').mockResolvedValue(undefined);

    render(<OfferViewTracker offerSlug="el-secreto-de-la-insulina" targetId="offer-section" />);

    expect(observerCallback).toBeUndefined();
    expect(trackSpy).not.toHaveBeenCalled();
  });
});
