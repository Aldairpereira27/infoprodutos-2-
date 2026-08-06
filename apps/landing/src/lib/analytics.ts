import { AnalyticsClient, createConsoleAdapter, createNoopAdapter } from '@el-secreto/analytics';

/**
 * Instancia unica do client de analytics para a landing page. Nesta fase
 * apenas o adaptador de console (debug) esta ativo - nenhum pixel real e
 * carregado sem autorizacao (ver docs/TRACKING_SPEC.md).
 *
 * Este modulo e importado por componentes client ('use client'), por isso
 * le a variavel de ambiente diretamente via acesso estatico
 * `process.env.NEXT_PUBLIC_*` (exigido pelo Next.js para inlining no bundle
 * do navegador) em vez de reusar `loadEnv()` de `./env`, que valida o
 * objeto `process.env` inteiro e so funciona em contexto server-side.
 */
const isAnalyticsDebugEnabled = process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === 'true';

export const analyticsClient = new AnalyticsClient([
  isAnalyticsDebugEnabled ? createConsoleAdapter() : createNoopAdapter(),
]);
