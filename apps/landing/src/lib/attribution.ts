import {
  createLocalStorageAttributionStorage,
  type AttributionStorage,
} from '@el-secreto/attribution';

/** So deve ser chamado em codigo client-side (dentro de useEffect/handlers). */
export function getBrowserAttributionStorage(): AttributionStorage {
  return createLocalStorageAttributionStorage(window.localStorage);
}
