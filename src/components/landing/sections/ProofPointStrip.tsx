import { cn } from '@/lib/utils';
import type { ProofPointStripContent } from '@/data/proof-points';
import { CONTAINER, NUMERIC } from '../tokens';

/**
 * Kennzahlen-Leiste: strenges 4-Spalten-Raster mit 1px-Trennlinien (gap-px auf Linienfarbe),
 * auf Mobile 2 × 2. Kennzahl groß mit tabular-nums, Beschriftung 13px.
 */
export function ProofPointStrip({ content }: { content: ProofPointStripContent }) {
  return (
    <section aria-label={content.label} className="border-b border-line bg-surface py-8 sm:py-10">
      <div className={CONTAINER}>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-box border border-line bg-line lg:grid-cols-4">
          {content.items.map((item) => (
            <div key={item.value} className="flex flex-col bg-surface px-5 py-5 sm:px-6 sm:py-6">
              <dt className="order-2 mt-2 text-[13px] leading-snug text-ink-muted">{item.label}</dt>
              <dd className={cn(NUMERIC, 'order-1 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl')}>
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
