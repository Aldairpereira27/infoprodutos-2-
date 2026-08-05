'use client';

import { useEffect } from 'react';
import { captureAttribution } from '@el-secreto/attribution';
import { analyticsClient } from '../lib/analytics';
import { getBrowserAttributionStorage } from '../lib/attribution';

export interface PageViewTrackerProps {
  path: string;
}

/**
 * Captura a atribuicao de entrada e dispara page_view + landing_view uma
 * vez, na montagem da pagina. Nao renderiza nada visivel.
 */
export function PageViewTracker({ path }: PageViewTrackerProps) {
  useEffect(() => {
    const storage = getBrowserAttributionStorage();
    const snapshot = captureAttribution(new URLSearchParams(window.location.search), storage, {
      path,
    });

    void analyticsClient.track({
      name: 'page_view',
      properties: { path, attribution: snapshot.params },
    });
    void analyticsClient.track({
      name: 'landing_view',
      properties: { path, attribution: snapshot.params },
    });
  }, [path]);

  return null;
}
