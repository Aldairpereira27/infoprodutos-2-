import { z } from 'zod';

const currencyCodeSchema = z.enum(['USD', 'BRL', 'MXN', 'COP', 'ARS', 'CLP', 'PEN']);

const moneySchema = z.object({
  amountInMinorUnits: z.number().int().positive(),
  currency: currencyCodeSchema,
});

export const bonusIdSchema = z.string().regex(/^bonus-[1-6]$/);

/** Valida a forma da configuracao comercial central (ver @el-secreto/config). */
export const offerConfigSchema = z.object({
  productName: z.string().min(1),
  productSlug: z
    .string()
    .regex(/^[a-z0-9-]+$/, 'productSlug deve conter apenas letras minusculas, numeros e hifen'),
  price: moneySchema,
  checkoutUrl: z.url(),
  planDurationDays: z.number().int().positive(),
  bonusCount: z.number().int().nonnegative(),
  guaranteeDays: z.number().int().nonnegative(),
});

export type OfferConfigInput = z.infer<typeof offerConfigSchema>;
