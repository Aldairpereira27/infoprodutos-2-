import { validateSharedEnv, type SharedEnv } from '@el-secreto/validation';

let cachedEnv: SharedEnv | undefined;

/**
 * Le e valida process.env uma unica vez por processo. Lanca um erro com
 * mensagem clara caso alguma variavel obrigatoria esteja ausente ou
 * invalida (ver docs/ENVIRONMENT.md). Chame no ponto de entrada do app,
 * nao dentro de componentes de UI.
 */
export function loadEnv(source: Record<string, string | undefined> = process.env): SharedEnv {
  if (!cachedEnv) {
    cachedEnv = validateSharedEnv(source);
  }
  return cachedEnv;
}

/** Utilitario de teste: limpa o cache do ambiente carregado. */
export function __resetEnvCacheForTests(): void {
  cachedEnv = undefined;
}
