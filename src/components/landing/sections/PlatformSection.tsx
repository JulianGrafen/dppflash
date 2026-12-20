import { ArrowRight, Check, FileText } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import type { RoleTabsContent } from '@/data/roles';
import { ICON_PROPS } from '../icons';
import { ANCHORS, CARD, LABEL, NUMERIC } from '../tokens';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';
import { StatusBadge } from '../ui/StatusBadge';
import { RoleTabs } from './RoleTabs';

type Platform = LandingContent['platform'];

interface PlatformSectionProps {
  platform: Platform;
  roles: RoleTabsContent;
}

/** Plattform: drei Arbeitsschritte im Architektur-Raster, Nutzen je Rolle (Tabs), dann der Lieferanten-Prozess. */
export function PlatformSection({ platform, roles }: PlatformSectionProps) {
  const { title, more, outcomes, steps, stepLabel, snippets, supplier } = platform;
  const visuals: ReactNode[] = [
    <MappingSnippet key="mapping" {...snippets.mapping} />,
    <ReviewSnippet key="review" {...snippets.review} />,
    <AccessSnippet key="access" {...snippets.access} />,
  ];

  return (
    <EnterpriseSection id={ANCHORS.platform} labelledBy="platform-title">
      <SectionHeader id="platform-title" title={title} more={more} />
      <OutcomeLine items={outcomes} />

      {/* Subgrid: Textblöcke und Vorschauen teilen sich je eine Zeile, damit alle Vorschauen auf gleicher Höhe beginnen. */}
      <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-box border border-line bg-line lg:grid-cols-3 lg:grid-rows-[auto_1fr]">
        {steps.map((step, index) => (
          <li key={step.title} className="grid bg-surface lg:row-span-2 lg:grid-rows-subgrid lg:gap-0">
            <div className="p-6">
              <p className={cn(NUMERIC, 'text-xs text-ink-muted')}>
                <span className="sr-only">{stepLabel} </span>
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{step.text}</p>
            </div>
            <div className="border-t border-line bg-surface-muted p-4">{visuals[index]}</div>
          </li>
        ))}
      </ol>

      <RoleTabs content={roles} />

      <SupplierProcess supplier={supplier} />
    </EnterpriseSection>
  );
}

/** Ergebnis-Zusammenfassung: drei Kennpunkte in einer Zeile, getrennt durch 1px-Linien; mobil gestapelt. */
function OutcomeLine({ items }: { items: Platform['outcomes'] }) {
  return (
    <ul className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-2">
      {items.map((item, index) => (
        <li
          key={item}
          className={cn(
            'flex items-center gap-2 text-[0.9375rem] font-medium text-ink',
            index > 0 && 'sm:ml-5 sm:border-l sm:border-line sm:pl-5',
          )}
        >
          <Check {...ICON_PROPS} className="size-4 shrink-0 text-brand" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ---------- UI-Ausschnitte (statisch, Beispieldaten) ---------- */

function SnippetFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={cn(CARD, 'overflow-hidden')} aria-label={title} role="figure">
      <p className={cn(LABEL, 'border-b border-line px-3 py-2 text-[10px]')}>{title}</p>
      {children}
    </div>
  );
}

function MappingSnippet({ title, rows }: Platform['snippets']['mapping']) {
  return (
    <SnippetFrame title={title}>
      <ul className="divide-y divide-line">
        {rows.map((row) => (
          <li key={row.field} className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 py-2 text-xs">
            <span className="flex min-w-0 items-center gap-1.5 text-ink">
              <FileText {...ICON_PROPS} className="size-3.5 shrink-0 text-ink-muted" />
              <span className="truncate">{row.source}</span>
              <span className={cn(NUMERIC, 'shrink-0 text-[10px] text-ink-muted')}>{row.page}</span>
            </span>
            <ArrowRight {...ICON_PROPS} className="size-3 text-ink-muted" />
            <span className="truncate font-medium text-ink">{row.field}</span>
          </li>
        ))}
      </ul>
    </SnippetFrame>
  );
}

function ReviewSnippet({ title, checks, statusLabels, protocolTitle, protocol }: Platform['snippets']['review']) {
  return (
    <SnippetFrame title={title}>
      <ul className="divide-y divide-line">
        {checks.map((check) => (
          <li key={check.label} className="flex items-center justify-between gap-2 px-3 py-2 text-xs">
            <span className="truncate text-ink">{check.label}</span>
            <StatusBadge status={check.status} label={statusLabels[check.status]} />
          </li>
        ))}
      </ul>
      <div className="border-t border-line bg-surface-muted/60 px-3 py-2">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">{protocolTitle}</p>
        <ul className="mt-1 space-y-0.5">
          {protocol.map((entry) => (
            <li key={entry.time} className="flex gap-2 text-[11px]">
              <time className={cn(NUMERIC, 'text-ink-muted')}>{entry.time}</time>
              <span className="truncate text-ink">{entry.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </SnippetFrame>
  );
}

function AccessSnippet({ title, columns, rows }: Platform['snippets']['access']) {
  return (
    <SnippetFrame title={title}>
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-line text-[10px] uppercase tracking-[0.08em] text-ink-muted">
            <th scope="col" className="px-3 py-1.5 font-semibold">{columns[0]}</th>
            <th scope="col" className="px-3 py-1.5 font-semibold">{columns[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(([role, data]) => (
            <tr key={role}>
              <th scope="row" className="whitespace-nowrap px-3 py-2 font-medium text-ink">{role}</th>
              <td className="px-3 py-2 text-ink-muted">{data}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SnippetFrame>
  );
}

/* ---------- Lieferanten-Portal als Prozess-Kasten ---------- */

function SupplierProcess({ supplier }: { supplier: Platform['supplier'] }) {
  return (
    <article
      id={ANCHORS.supplier}
      aria-labelledby="supplier-title"
      className={cn(CARD, 'mt-6 grid scroll-mt-20 grid-cols-1 lg:grid-cols-12')}
    >
      <div className="p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-line">
        <h3 id="supplier-title" className="text-xl font-semibold tracking-tight text-ink text-balance">
          {supplier.title}
        </h3>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">{supplier.text}</p>
      </div>

      <div className="flex flex-col border-t border-line lg:col-span-7 lg:border-t-0">
        <div className="p-6 sm:p-8">
          <p className={LABEL}>{supplier.flowTitle}</p>
          <ol className="mt-4 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {supplier.flow.map((stage, index) => (
              <Fragment key={stage.label}>
                {index > 0 && (
                  <li aria-hidden="true" className="hidden items-center sm:flex">
                    <ArrowRight {...ICON_PROPS} className="size-4 text-ink-muted" />
                  </li>
                )}
                <li className="rounded-ctl border border-line bg-surface-muted p-3">
                  <p className={cn(NUMERIC, 'text-[10px] text-ink-muted')}>{String(index + 1).padStart(2, '0')}</p>
                  <StatusBadge status={stage.status} label={stage.label} className="mt-1.5" />
                  <p className="mt-2 text-xs leading-snug text-ink-muted">{stage.detail}</p>
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
        <aside className="mt-auto border-t border-line bg-surface-muted px-6 py-5 sm:px-8">
          <p className="text-sm font-semibold text-ink">{supplier.note.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{supplier.note.text}</p>
        </aside>
      </div>
    </article>
  );
}
