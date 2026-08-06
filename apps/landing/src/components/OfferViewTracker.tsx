'use client';

import { useEffect, useRef } from 'react';
import { captureAttribution } from '@el-secreto/attribution';
import { analyticsClient } from '../lib/analytics';
import { getBrowserAttributionStorage } from '../lib/attribution';

export interface OfferViewTrackerProps {
  offerSlug: string;
  targetId: string;
}

/**
 * Observa a secao de oferta via IntersectionObserver e dispara offer_view
 * uma unica vez quando ela entra em viewport (ver docs/TRACKING_SPEC.md).
 * Nao renderiza nada visivel.
 */
export function OfferViewTracker({ offerSlug, targetId }: OfferViewTrackerProps) {
  const hasFiredRef = useRef(false);

  useEffect(() => {
    const node = document.getElementById(targetId);
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasFiredRef.current) return;
        hasFiredRef.current = true;
        observer.disconnect();

        const storage = getBrowserAttributionStorage();
        const snapshot = captureAttribution(new URLSearchParams(window.location.search), storage, {
          path: window.location.pathname,
        });

        void analyticsClient.track({
          name: 'offer_view',
          properties: { offerSlug, attribution: snapshot.params },
        });
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [offerSlug, targetId]);

  return null;
}
