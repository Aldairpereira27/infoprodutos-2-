import type { AttributionSnapshot } from '@el-secreto/types';

export const ATTRIBUTION_STORAGE_KEY = 'el-secreto:attribution';

/**
 * Abstracao de persistencia para o snapshot de atribuicao. Permite trocar
 * o mecanismo de armazenamento (localStorage, cookie, memoria) sem afetar
 * a logica de captura.
 */
export interface AttributionStorage {
  get(): AttributionSnapshot | null;
  set(snapshot: AttributionSnapshot): void;
  clear(): void;
}

/** Armazenamento em memoria - usado em testes e em ambientes sem window (SSR). */
export function createMemoryAttributionStorage(): AttributionStorage {
  let current: AttributionSnapshot | null = null;
  return {
    get: () => current,
    set: (snapshot) => {
      current = snapshot;
    },
    clear: () => {
      current = null;
    },
  };
}

/**
 * Armazenamento baseado em localStorage do navegador. So deve ser
 * instanciado em ambiente client-side (verifique `typeof window !== 'undefined'`
 * antes de usar).
 */
export function createLocalStorageAttributionStorage(
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>,
): AttributionStorage {
  return {
    get: () => {
      const raw = storage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (!raw) return null;
      try {
        return JSON.parse(raw) as AttributionSnapshot;
      } catch {
        return null;
      }
    },
    set: (snapshot) => {
      storage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(snapshot));
    },
    clear: () => {
      storage.removeItem(ATTRIBUTION_STORAGE_KEY);
    },
  };
}
