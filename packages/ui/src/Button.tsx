import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:outline-rose-600',
  secondary: 'bg-white text-rose-700 border border-rose-600 hover:bg-rose-50',
};

/** Botao base, mobile-first, usado tanto na landing page quanto no aplicativo. */
export function Button({ variant = 'primary', className, children, ...rest }: ButtonProps) {
  const classes = [
    'inline-flex w-full items-center justify-center rounded-lg px-6 py-3 text-base font-semibold',
    'transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto',
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
