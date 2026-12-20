import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { FOCUS_RING, FOCUS_RING_INVERSE } from '../tokens';

type Variant = 'primary' | 'secondary' | 'inverse' | 'inverseOutline';
type Size = 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-ctl font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  secondary: 'border border-line-strong bg-surface text-ink hover:border-ink hover:bg-surface-muted',
  /** Für die dunkle Fläche (Security-Panel). */
  inverse: 'bg-white text-ink hover:bg-surface-muted',
  inverseOutline: 'border border-white/30 text-white hover:border-white hover:bg-white/5',
};

const isInverse = (variant: Variant) => variant === 'inverse' || variant === 'inverseOutline';

const SIZES: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-[0.9375rem]',
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

const buttonClasses = ({ variant = 'primary', size = 'md' }: StyleProps, className?: string) =>
  cn(BASE, VARIANTS[variant], SIZES[size], isInverse(variant) ? FOCUS_RING_INVERSE : FOCUS_RING, className);

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonClasses({ variant, size }, className)} {...props} />;
}

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClasses({ variant, size }, className)} {...props} />;
}
