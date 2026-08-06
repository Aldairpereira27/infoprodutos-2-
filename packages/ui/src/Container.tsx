import type { HTMLAttributes, ReactNode } from 'react';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/** Container de largura maxima, mobile-first, com padding horizontal consistente. */
export function Container({ className, children, ...rest }: ContainerProps) {
  const classes = ['mx-auto w-full max-w-screen-sm px-4 sm:max-w-screen-md', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
