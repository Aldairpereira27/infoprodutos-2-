import { loadEnv } from '@el-secreto/config';

/**
 * Valida process.env uma vez, no momento em que este modulo e importado
 * pela primeira vez (ver app/layout.tsx).
 */
export const env = loadEnv();
