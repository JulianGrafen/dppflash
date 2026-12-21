import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import { CARD, LABEL, NUMERIC, TAG } from '../tokens';
import { QrGlyph } from '../ui/QrGlyph';
import { StatusBadge } from '../ui/StatusBadge';

interface ComplianceConsoleProps {
  console: LandingContent['hero']['console'];
  className?: string;
}

/**
 * Kompakte Pass-Karte (statisch, Beispieldaten): Produkt, Vollständigkeit, Pflichtfelder in je einer Zeile,
 * darunter QR-Code und letzte Aktivität.
 */
export function ComplianceConsole({ console: c, className }: ComplianceConsoleProps) {
  const { pass } = c;
  const percent = Math.round((pass.completed / pass.total) * 100);
  const lastActivity = c.audit.entries[0];

  return (
    <figure
      aria-label={c.ariaLabel}
      className={cn(CARD, 'w-full max-w-full overflow-hidden shadow-[0_24px_60px_-24px_rgba(15,23,42,0.45)] sm:max-w-sm', className)}
    >
      <div className="flex items-start justify-between gap-3 px-5 pb-4 pt-5">
        <div className="min-w-0">
          <p className={LABEL}>{pass.title}</p>
          <p className="mt-1.5 truncate font-semibold text-ink">{pass.product}</p>
          <p className={cn(NUMERIC, 'mt-0.5 text-[13px] text-ink-muted md:text-[11px]')}>{pass.passId}</p>
        </div>
        <span className={cn(TAG, 'shrink-0 border-line-strong bg-surface-muted text-ink-muted')}>{c.sampleBadge}</span>
      </div>

      <div className="flex items-center gap-3 px-5 pb-4">
        {/* Fortschritt in Corporate Navy (#0F2A4A) auf heller Schiene */}
        <div aria-hidden="true" className="h-1.5 flex-1 bg-line">
          <div className="h-full bg-brand" style={{ width: `${percent}%` }} />
        </div>
        <span className={cn(NUMERIC, 'text-[13px] text-ink-muted md:text-[11px]')}>
          <span className="font-medium text-brand">
            {pass.completed}/{pass.total}
          </span>{' '}
          {pass.completenessLabel}
        </span>
      </div>

      <dl className="divide-y divide-line border-t border-line">
        {/* Mobil kompakt: nur die ersten drei Zeilen */}
        {pass.fields.map((field, index) => (
          <div
            key={field.label}
            className={cn('items-center justify-between gap-3 px-5 py-2.5', index < 3 ? 'flex' : 'hidden md:flex')}
          >
            <dt className="min-w-0 truncate text-sm text-ink md:text-[13px]">{field.label}</dt>
            <dd className="shrink-0">
              <StatusBadge status={field.status} label={pass.statusLabels[field.status]} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex items-center gap-3 border-t border-line bg-surface-muted px-5 py-3">
        <QrGlyph className="size-10 shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink md:text-xs">{c.qr.title}</p>
          {lastActivity && (
            <p className="mt-0.5 truncate text-[13px] text-ink-muted md:text-[11px]">
              <time className={NUMERIC}>{lastActivity.time}</time> · {lastActivity.text}
            </p>
          )}
        </div>
      </div>
    </figure>
  );
}
