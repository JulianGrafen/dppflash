import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '../icons';
import { FOCUS_RING } from '../tokens';
import type { Link } from '@/data/landing/types';

/** Ruhiger Weiterführungs-Link („Mehr …  →“) für Verweise auf Unterseiten. */
export function TextLink({ label, href, className }: Link & { className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex items-center gap-1.5 rounded-ctl font-medium text-brand hover:text-brand-hover',
        FOCUS_RING,
        className,
      )}
    >
      {label}
      <ArrowRight {...ICON_PROPS} className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
    </a>
  );
}
