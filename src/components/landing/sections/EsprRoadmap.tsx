import { cn } from '@/lib/utils';
import type { LandingContent, Locale } from '@/data/landing/types';
import { ANCHORS, CARD, LABEL, NUMERIC } from '../tokens';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';
import { StatusBadge } from '../ui/StatusBadge';
import { ProductRangeSlider } from './ProductRangeSection';

interface EsprRoadmapProps {
  roadmap: LandingContent['roadmap'];
  locale: Locale;
}

const CELL = 'px-5 py-4 align-top';

/**
 * Regulatorik & Branchen: Roadmap nach Produktgruppen.
 * Ab md eine Tabelle; darunter je Produktgruppe eine gestapelte Karte – kein horizontales Scrollen.
 */
export function EsprRoadmap({ roadmap: { title, more, caption, columns, rows, note }, locale }: EsprRoadmapProps) {
  return (
    <EnterpriseSection id={ANCHORS.industries} labelledBy="roadmap-title">
      <SectionHeader id="roadmap-title" title={title} more={more} />

      {/* Produktgruppen-Slider mit Fotos */}
      <div className="mt-10 md:mt-12">
        <ProductRangeSlider locale={locale} />
      </div>

      {/* Desktop/Tablet */}
      <div className={cn(CARD, 'mt-12 hidden overflow-hidden md:block')}>
        <table className="w-full border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b border-line bg-surface-muted text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            <tr>
              {[columns.group, columns.legalBasis, columns.status, columns.availability].map((label) => (
                <th key={label} scope="col" className={cn(CELL, 'py-3 font-semibold')}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.group} className={cn(row.active && 'bg-surface-muted/60')}>
                <th
                  scope="row"
                  className={cn(CELL, 'font-semibold text-ink', row.active && 'shadow-[inset_2px_0_0_var(--color-brand)]')}
                >
                  {row.group}
                  {row.scope && <span className="mt-0.5 block text-sm font-normal text-ink-muted">{row.scope}</span>}
                </th>
                <td className={cn(CELL, NUMERIC, 'text-sm text-ink-muted')}>{row.legalBasis}</td>
                <td className={cn(CELL, row.active ? 'font-semibold text-ink' : 'text-ink-muted')}>{row.status}</td>
                <td className={CELL}>
                  <StatusBadge status={row.active ? 'approved' : 'missing'} label={row.availability} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobil: gestapelte Karten */}
      <ul className="mt-10 space-y-3 md:hidden" aria-label={caption}>
        {rows.map((row) => (
          <li
            key={row.group}
            className={cn(CARD, 'p-5', row.active && 'border-l-2 border-l-brand bg-surface-muted/60')}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-ink">{row.group}</h3>
                {row.scope && <p className="mt-0.5 text-[15px] text-ink-muted">{row.scope}</p>}
              </div>
              <StatusBadge status={row.active ? 'approved' : 'missing'} label={row.availability} className="mt-1" />
            </div>
            <dl className="mt-4 space-y-3 border-t border-line pt-4">
              <div>
                <dt className={LABEL}>{columns.status}</dt>
                <dd className={cn('mt-1 text-base leading-relaxed', row.active ? 'font-semibold text-ink' : 'text-ink-muted')}>
                  {row.status}
                </dd>
              </div>
              <div>
                <dt className={LABEL}>{columns.legalBasis}</dt>
                <dd className={cn(NUMERIC, 'mt-1 text-base text-ink-muted')}>{row.legalBasis}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted md:text-sm">{note}</p>
    </EnterpriseSection>
  );
}
