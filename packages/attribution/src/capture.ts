import type { AttributionSnapshot } from '@el-secreto/types';
import { parseAttributionParams } from '@el-secreto/validation';
import type { AttributionStorage } from './storage';

export interface CaptureAttributionOptions {
  /** Caminho atual, registrado como entryPath apenas no primeiro contato. */
  path: string;
  /**
   * Quando true, sobrescreve um snapshot existente com os novos parametros
   * (ultimo clique vence). O padrao e falso: a primeira atribuicao
   * capturada e preservada durante toda a sessao (first-touch).
   */
  overrideExisting?: boolean;
  now?: () => Date;
}

/**
 * Captura os parametros de atribuicao da URL atual e persiste o primeiro
 * snapshot da sessao. Chamadas subsequentes nao sobrescrevem a atribuicao
 * original, a menos que `overrideExisting` seja true e existam novos
 * parametros de atribuicao na URL atual.
 */
export function captureAttribution(
  searchParams: URLSearchParams,
  storage: AttributionStorage,
  options: CaptureAttributionOptions,
): AttributionSnapshot {
  const existing = storage.get();
  const params = parseAttributionParams(searchParams);
  const hasNewParams = Object.keys(params).length > 0;

  if (existing && !(options.overrideExisting && hasNewParams)) {
    return existing;
  }

  const now = options.now?.() ?? new Date();
  const snapshot: AttributionSnapshot = {
    params,
    entryPath: options.path,
    capturedAt: now.toISOString(),
  };

  storage.set(snapshot);
  return snapshot;
}

/** Le o snapshot de atribuicao atual sem modifica-lo. */
export function getAttribution(storage: AttributionStorage): AttributionSnapshot | null {
  return storage.get();
}
