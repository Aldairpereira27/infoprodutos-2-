import { z } from 'zod';

/**
 * Esquema de variaveis de ambiente compartilhadas entre os apps.
 * Mantenha em sincronia com .env.example e docs/ENVIRONMENT.md.
 *
 * Todas as variaveis publicas (NEXT_PUBLIC_*) sao expostas ao navegador -
 * nunca coloque segredos nesse grupo.
 */
export const sharedEnvSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  NEXT_PUBLIC_SITE_URL: z.url(),
  NEXT_PUBLIC_MEMBER_APP_URL: z.url(),
  NEXT_PUBLIC_DEFAULT_LOCALE: z.string().min(2).default('es-419'),

  NEXT_PUBLIC_CHECKOUT_URL: z.url(),
  NEXT_PUBLIC_OFFER_PRICE_AMOUNT: z.coerce.number().int().positive(),
  NEXT_PUBLIC_OFFER_CURRENCY: z.string().length(3).default('USD'),

  NEXT_PUBLIC_META_PIXEL_ID: z.string().optional(),
  NEXT_PUBLIC_GOOGLE_ANALYTICS_ID: z.string().optional(),
  NEXT_PUBLIC_ANALYTICS_DEBUG: z.coerce.boolean().default(false),
});

export type SharedEnv = z.infer<typeof sharedEnvSchema>;

/**
 * Valida um objeto de variaveis de ambiente (tipicamente process.env) contra
 * o esquema compartilhado e retorna um erro legivel caso algo obrigatorio
 * esteja ausente ou invalido. Chame isso no ponto de entrada de cada app.
 */
export function validateSharedEnv(source: Record<string, string | undefined>): SharedEnv {
  const result = sharedEnvSchema.safeParse(source);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
      .join('\n');
    throw new Error(
      `Variaveis de ambiente invalidas ou ausentes:\n${issues}\n\n` +
        'Consulte .env.example e docs/ENVIRONMENT.md para a lista completa.',
    );
  }
  return result.data;
}
