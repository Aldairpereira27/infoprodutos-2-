export interface PriceTagProps {
  /** Preco ja formatado (ver formatOfferPrice em @el-secreto/config). */
  formattedPrice: string;
  className?: string;
}

/** Exibe o preco da oferta. Nunca hardcode o valor - sempre receba-o formatado. */
export function PriceTag({ formattedPrice, className }: PriceTagProps) {
  const classes = ['text-3xl font-bold text-rose-700', className].filter(Boolean).join(' ');
  return <span className={classes}>{formattedPrice}</span>;
}
