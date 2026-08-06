import { loadEnv } from '@el-secreto/config';

/**
 * Valida process.env uma vez, no momento em que este modulo e importado
 * pela primeira vez (ver app/layout.tsx). Uma variavel obrigatoria ausente
 * interrompe o build/start com uma mensagem clara em vez de falhar
 * silenciosamente em runtime.
 */
export const env = loadEnv();
