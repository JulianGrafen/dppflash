// Wiederkehrende Inhaltsblöcke der Unterseiten.
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { NUMERIC } from '../tokens';
import { CheckList } from '../ui/CheckList';

export interface StepItem {
  title: string;
  text?: string;
  points?: string[];
}

/** Nummerierte Zellen im Hairline-Raster (01, 02, …) – für Abläufe und Leistungsbereiche. */
export function StepCards({ items, columns = 3 }: { items: StepItem[]; columns?: 2 | 3 | 4 }) {
  return (
    <ol
      className={cn(
        'mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-box border border-line bg-line md:grid-cols-2',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
      )}
    >
      {items.map((item, index) => (
        <li key={item.title} className="flex flex-col bg-surface p-6">
          <p className={cn(NUMERIC, 'text-xs text-ink-muted')}>{String(index + 1).padStart(2, '0')}</p>
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
          {item.text && <p className="mt-2 leading-relaxed text-ink-muted">{item.text}</p>}
          {item.points && <CheckList items={item.points} className="mt-4" />}
        </li>
      ))}
    </ol>
  );
}

/** Kennzahlen-/Faktenleiste: Monospace-Werte, Hairline-Raster. */
export function FactList({ items, className }: { items: { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-2 gap-px overflow-hidden rounded-box border border-line bg-line', className)}>
      {items.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse bg-surface p-5">
          <dt className="mt-1 text-sm text-ink-muted">{label}</dt>
          <dd className={cn(NUMERIC, 'text-xl font-medium tracking-tight text-ink')}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Zweispaltiger Textblock: Überschrift links, Inhalt rechts. */
export function SplitText({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">{aside}</div>
      <div className="space-y-5 text-[1.0625rem] leading-relaxed text-ink-muted lg:col-span-7">{children}</div>
    </div>
  );
}
