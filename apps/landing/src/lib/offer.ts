import { buildOfferConfig, formatOfferPrice } from '@el-secreto/config';
import { env } from './env';

export const offer = buildOfferConfig(env);
export const formattedOfferPrice = formatOfferPrice(offer, env.NEXT_PUBLIC_DEFAULT_LOCALE);
