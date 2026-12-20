import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import { ANCHORS, CARD, NUMERIC } from '../tokens';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';
import { StatusBadge } from '../ui/StatusBadge';

interface EsprRoadmapProps {
  roadmap: LandingContent['roadmap'];
}

const CELL = 'px-5 py-4 align-top';

/** Regulatorik & Branchen: Roadmap nach Produktgruppen. */
export function EsprRoadmap({ roadmap: { title, more, caption, columns, rows, note } }: EsprRoadmapProps) {
  return (
    <EnterpriseSection id={ANCHORS.industries} labelledBy="roadmap-title">
      <SectionHeader id="roadmap-title" title={title} more={more} />

      <div className={cn(CARD, 'relative mt-12 overflow-x-auto')}>
        <table className="w-full min-w-[44rem] border-collapse text-left text-[0.9375rem]">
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

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">{note}</p>
    </EnterpriseSection>
  );
}
