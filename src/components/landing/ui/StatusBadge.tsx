import { cn } from '@/lib/utils';
import type { FieldStatus } from '@/data/landing/types';
import { TAG } from '../tokens';

/**
 * Eckiges Status-Tag mit Statuspunkt. Gedeckte Farben mit AA-Kontrast;
 * der Status ist zusätzlich immer als Text lesbar (nicht nur über Farbe).
 */
const STATUS_STYLES: Record<FieldStatus, { tag: string; dot: string }> = {
  approved: { tag: 'border-emerald-200 bg-emerald-50 text-emerald-800', dot: 'bg-emerald-600' },
  uploaded: { tag: 'border-sky-200 bg-sky-50 text-sky-800', dot: 'bg-sky-600' },
  requested: { tag: 'border-amber-200 bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
  missing: { tag: 'border-line-strong bg-surface-muted text-ink-muted', dot: 'bg-slate-400' },
};

interface StatusBadgeProps {
  status: FieldStatus;
  label: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const { tag, dot } = STATUS_STYLES[status];
  return (
    <span className={cn(TAG, 'whitespace-nowrap', tag, className)}>
      <span aria-hidden="true" className={cn('size-1.5 rounded-[1px]', dot)} />
      {label}
    </span>
  );
}
