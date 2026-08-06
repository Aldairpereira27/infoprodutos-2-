import type { AttributionSnapshot } from '@el-secreto/types';

/**
 * Anexa os parametros de atribuicao persistidos a uma URL de checkout,
 * preservando quaisquer query params ja existentes na URL base.
 */
export function appendAttributionToUrl(
  baseUrl: string,
  snapshot: AttributionSnapshot | null,
): string {
  if (!snapshot) return baseUrl;

  const url = new URL(baseUrl);
  for (const [key, value] of Object.entries(snapshot.params)) {
    if (value) {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}
