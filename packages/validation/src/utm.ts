import { z } from 'zod';
import { ATTRIBUTION_PARAM_KEYS } from '@el-secreto/types';

/**
 * Cada parametro de atribuicao e uma string curta e opcional. Nenhum
 * parametro e obrigatorio pois nem toda visita chega via campanha rastreada.
 */
const attributionParamSchema = z.string().trim().min(1).max(256).optional();

export const attributionParamsSchema = z.object({
  utm_source: attributionParamSchema,
  utm_medium: attributionParamSchema,
  utm_campaign: attributionParamSchema,
  utm_content: attributionParamSchema,
  utm_term: attributionParamSchema,
  fbclid: attributionParamSchema,
  src: attributionParamSchema,
  sck: attributionParamSchema,
});

export const attributionSnapshotSchema = z.object({
  params: attributionParamsSchema,
  entryPath: z.string().min(1),
  capturedAt: z.iso.datetime(),
});

export type AttributionParamsInput = z.infer<typeof attributionParamsSchema>;
export type AttributionSnapshotInput = z.infer<typeof attributionSnapshotSchema>;

/**
 * Extrai e valida os parametros de atribuicao reconhecidos a partir de uma
 * URLSearchParams (ou objeto equivalente). Parametros desconhecidos sao
 * ignorados; parametros invalidos (ex.: excedendo o tamanho maximo) sao
 * descartados silenciosamente para nao quebrar a navegacao do usuario.
 */
export function parseAttributionParams(
  searchParams: URLSearchParams | Record<string, string | undefined>,
): AttributionParamsInput {
  const source =
    searchParams instanceof URLSearchParams
      ? Object.fromEntries(searchParams.entries())
      : searchParams;

  const candidate: Record<string, string> = {};
  for (const key of ATTRIBUTION_PARAM_KEYS) {
    const value = source[key];
    if (typeof value === 'string' && value.length > 0) {
      candidate[key] = value;
    }
  }

  const result = attributionParamsSchema.safeParse(candidate);
  return result.success ? result.data : {};
}
