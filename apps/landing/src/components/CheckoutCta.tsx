'use client';

import { useCallback } from 'react';
import { captureAttribution, appendAttributionToUrl } from '@el-secreto/attribution';
import { Button } from '@el-secreto/ui';
import { analyticsClient } from '../lib/analytics';
import { getBrowserAttributionStorage } from '../lib/attribution';

export interface CheckoutCtaProps {
  offerSlug: string;
  checkoutUrl: string;
  priceAmountInMinorUnits: number;
  currency: string;
  ctaLocation: string;
  label: string;
}

/**
 * Botao de checkout: captura/preserva a atribuicao atual, anexa os
 * parametros a URL de checkout e dispara os eventos canonicos antes de
 * navegar. Ver docs/TRACKING_SPEC.md para o contrato de cada evento.
 */
export function CheckoutCta({
  offerSlug,
  checkoutUrl,
  priceAmountInMinorUnits,
  currency,
  ctaLocation,
  label,
}: CheckoutCtaProps) {
  const handleClick = useCallback(() => {
    const storage = getBrowserAttributionStorage();
    const snapshot = captureAttribution(new URLSearchParams(window.location.search), storage, {
      path: window.location.pathname,
    });

    void analyticsClient.track({
      name: 'checkout_click',
      properties: { offerSlug, ctaLocation, attribution: snapshot.params },
    });
    void analyticsClient.track({
      name: 'initiate_checkout',
      properties: { offerSlug, priceAmountInMinorUnits, currency, attribution: snapshot.params },
    });

    const destination = appendAttributionToUrl(checkoutUrl, snapshot);
    window.location.href = destination;
  }, [offerSlug, checkoutUrl, priceAmountInMinorUnits, currency, ctaLocation]);

  return (
    <Button type="button" onClick={handleClick}>
      {label}
    </Button>
  );
}
