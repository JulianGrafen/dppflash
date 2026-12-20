import { Fragment } from 'react';
import { cn } from '@/lib/utils';
import type { ArchitectureFlowContent, ArchitectureStage } from '@/data/architecture';
import { CARD, LABEL, NUMERIC } from '../tokens';
import { TextLink } from '../ui/TextLink';

interface ArchitectureFlowProps {
  content: ArchitectureFlowContent;
  /** HTML-ID für Sprungmarken (z. B. aus der Navigation). */
  id?: string;
  className?: string;
  /** Verweis auf das Trust- & Security-Center ausblenden (z. B. auf /security selbst). */
  hideCta?: boolean;
}

/**
 * Rein typografisches Flussdiagramm: drei Stufen mit 1px-Rahmen, verbunden durch dünne Linien.
 * Desktop horizontal, Mobile gestapelt mit vertikalen Verbindern.
 */
export function ArchitectureFlow({ content, id, className, hideCta = false }: ArchitectureFlowProps) {
  const titleId = `${id ?? 'architecture'}-title`;
  return (
    <figure id={id} aria-labelledby={titleId} className={cn('scroll-mt-20', className)}>
      <p className={LABEL}>{content.label}</p>
      <h3 id={titleId} className="mt-2 text-lg font-semibold tracking-tight text-ink text-balance">
        {content.title}
      </h3>
      <p className="sr-only">{content.description}</p>

      <ol
        className="mt-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1.5fr)_2.5rem_minmax(0,1fr)]"
      >
        {content.stages.map((stage, index) => (
          <Fragment key={stage.id}>
            {index > 0 && (
              <li aria-hidden="true" role="presentation" className="flex items-center justify-center">
                <Connector />
              </li>
            )}
            <li>
              <Stage stage={stage} index={index} emphasis={stage.id === 'platform'} />
            </li>
          </Fragment>
        ))}
      </ol>

      {!hideCta && <TextLink label={content.cta.label} href={content.cta.href} className="mt-6" />}
    </figure>
  );
}

function Stage({ stage, index, emphasis }: { stage: ArchitectureStage; index: number; emphasis: boolean }) {
  return (
    <div className={cn(CARD, 'h-full overflow-hidden', emphasis && 'border-brand')}>
      <div className={cn('flex items-baseline gap-2 border-b px-4 py-2.5', emphasis ? 'border-brand bg-brand text-white' : 'border-line bg-surface-muted')}>
        <span className={cn(NUMERIC, 'text-[11px]', emphasis ? 'text-white/80' : 'text-ink-muted')}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={cn('text-[11px] font-medium uppercase tracking-[0.08em]', emphasis ? 'text-white/80' : 'text-ink-muted')}>
          {stage.label}
        </span>
        <span className={cn('ml-auto text-sm font-semibold', emphasis ? 'text-white' : 'text-ink')}>{stage.title}</span>
      </div>
      <ul
        className={cn(
          'divide-line text-sm text-ink',
          emphasis ? 'grid grid-cols-1 gap-px bg-line sm:grid-cols-2' : 'divide-y',
        )}
      >
        {stage.items.map((item) => (
          <li key={item} className="bg-surface px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Dünne Verbindungslinie mit Pfeilspitze: vertikal auf Mobile, horizontal ab lg. */
function Connector() {
  return (
    <>
      <svg viewBox="0 0 10 28" className="h-7 w-2.5 text-line-strong lg:hidden" aria-hidden="true">
        <path d="M5 0V26M1.5 22.5L5 26l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg viewBox="0 0 40 10" className="hidden h-2.5 w-10 text-line-strong lg:block" aria-hidden="true" preserveAspectRatio="none">
        <path d="M0 5H38M34.5 1.5L38 5l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </>
  );
}
