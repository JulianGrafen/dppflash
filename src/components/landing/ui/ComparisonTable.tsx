import { cn } from '@/lib/utils';
import type { ComparisonData } from '@/data/landing/types';
import { LABEL, NUMERIC } from '../tokens';

/** Dezente Hervorhebung der eigenen Spalte. */
const HIGHLIGHT_BG = 'bg-[#F8FAFC]';

/**
 * Wiederverwendbare Vergleichstabelle.
 * Desktop (ab lg): präzise Tabelle mit Hairlines, hervorgehobene Spalte mit 2px-Top-Border in Navy.
 * Mobil: je Kriterium eine gestapelte Karte – kein horizontales Scrollen oder Abschneiden.
 */
export function ComparisonTable({ data, className }: { data: ComparisonData; className?: string }) {
  const { caption, criterionLabel, columns, rows } = data;

  return (
    <div className={className}>
      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-sm border border-line bg-surface lg:block">
        <table className="w-full table-fixed border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">{caption}</caption>
          <colgroup>
            <col className="w-[22%]" />
            {columns.map((column) => (
              <col key={column.label} className={cn(column.highlight ? 'w-[28%]' : 'w-[25%]')} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={cn(LABEL, 'px-5 py-4 align-bottom')}>
                {criterionLabel}
              </th>
              {columns.map((column) => (
                <th
                  key={column.label}
                  scope="col"
                  className={cn(
                    'border-l border-line px-5 py-4 align-bottom',
                    column.highlight
                      ? cn(HIGHLIGHT_BG, 'border-t-2 border-t-brand font-semibold text-ink')
                      : 'font-medium text-ink-muted',
                  )}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.criterion} className="border-b border-line last:border-b-0">
                <th scope="row" className="px-5 py-4 align-top font-semibold text-ink">
                  {row.criterion}
                </th>
                {columns.map((column, index) => (
                  <td
                    key={column.label}
                    className={cn(
                      'border-l border-line px-5 py-4 align-top leading-relaxed',
                      column.highlight ? cn(HIGHLIGHT_BG, 'font-semibold text-ink') : 'text-ink-muted',
                    )}
                  >
                    {row.values[index]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobil */}
      <ul className="space-y-4 lg:hidden">
        {rows.map((row) => (
          <li key={row.criterion} className="overflow-hidden rounded-sm border border-line bg-surface">
            <h3 className="border-b border-line px-4 py-3 font-semibold text-ink">{row.criterion}</h3>
            <dl className="divide-y divide-line">
              {columns.map((column, index) => (
                <div
                  key={column.label}
                  className={cn('px-4 py-3', column.highlight && cn(HIGHLIGHT_BG, 'border-l-2 border-l-brand'))}
                >
                  <dt className={cn(NUMERIC, 'text-[11px] uppercase tracking-[0.08em] text-ink-muted')}>{column.label}</dt>
                  <dd
                    className={cn(
                      'mt-1 text-[0.9375rem] leading-relaxed',
                      column.highlight ? 'font-semibold text-ink' : 'text-ink-muted',
                    )}
                  >
                    {row.values[index]}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
