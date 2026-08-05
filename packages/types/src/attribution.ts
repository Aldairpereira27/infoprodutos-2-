/**
 * Parametros de UTM capturados na entrada do usuario.
 * Todos os campos sao opcionais pois nem toda visita chega via campanha.
 */
export interface UtmParams {
  utm_source?: string | undefined;
  utm_medium?: string | undefined;
  utm_campaign?: string | undefined;
  utm_content?: string | undefined;
  utm_term?: string | undefined;
}

/**
 * Identificadores de clique de plataformas de anuncio e afiliacao,
 * capturados junto com as UTMs.
 */
export interface ClickIds {
  fbclid?: string | undefined;
  /** Parametro de origem usado por algumas plataformas de checkout/afiliados. */
  src?: string | undefined;
  /** Parametro de sub-click (sck) usado por algumas plataformas de checkout/afiliados. */
  sck?: string | undefined;
}

/** Uniao de todos os parametros de atribuicao suportados nesta fundacao. */
export type AttributionParams = UtmParams & ClickIds;

/** Nomes de todos os parametros de atribuicao reconhecidos, em ordem de captura. */
export const ATTRIBUTION_PARAM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'src',
  'sck',
] as const satisfies readonly (keyof AttributionParams)[];

export type AttributionParamKey = (typeof ATTRIBUTION_PARAM_KEYS)[number];

/**
 * Snapshot de atribuicao persistido no primeiro contato do visitante.
 * Deve permanecer imutavel durante a sessao para preservar a atribuicao original.
 */
export interface AttributionSnapshot {
  params: AttributionParams;
  /** Caminho da pagina onde a atribuicao foi capturada pela primeira vez. */
  entryPath: string;
  /** ISO 8601. */
  capturedAt: string;
}
