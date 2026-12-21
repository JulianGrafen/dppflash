import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { SectionIntro } from '@/data/landing/types';
import { CONTAINER, DISPLAY, LABEL } from '../tokens';
import { TextLink } from './TextLink';

type Tone = 'default' | 'muted';

const TONES: Record<Tone, string> = {
  default: 'bg-surface',
  muted: 'bg-surface-muted',
};

interface EnterpriseSectionProps {
  id?: string;
  tone?: Tone;
  /** Vertikaler Rhythmus: "regular" für Inhaltssektionen, "compact" für Leisten. */
  spacing?: 'regular' | 'compact';
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

/** Sektionsrahmen: Fläche, durchgehende 1px-Hairline oben, Container, dichter vertikaler Rhythmus. */
export function EnterpriseSection({
  id,
  tone = 'default',
  spacing = 'regular',
  labelledBy,
  className,
  children,
}: EnterpriseSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'scroll-mt-16 border-t border-line',
        TONES[tone],
        spacing === 'regular' ? 'py-12 md:py-20' : 'py-8 sm:py-10',
        className,
      )}
    >
      <div className={CONTAINER}>{children}</div>
    </section>
  );
}

interface SectionHeaderProps extends SectionIntro {
  id: string;
  className?: string;
}

/**
 * Sektionskopf im 12-Spalten-Raster: links Label und einfarbige Headline,
 * rechts Einleitung und optionaler Verweis auf eine Unterseite.
 */
export function SectionHeader({ id, label, title, intro, more, className }: SectionHeaderProps) {
  return (
    <header className={cn('grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12', className)}>
      <div className="lg:col-span-7">
        {label && <Label>{label}</Label>}
        <h2 id={id} className={cn('text-[1.75rem] leading-tight sm:text-4xl lg:leading-[1.1]', label && 'mt-3', DISPLAY)}>
          {title}
        </h2>
      </div>
      {(intro || more) && (
        <div className="lg:col-span-5">
          {intro && <p className="text-[1.0625rem] leading-relaxed text-ink-muted">{intro}</p>}
          {more && <TextLink {...more} className="mt-3" />}
        </div>
      )}
    </header>
  );
}

/** Kategorie-Label über Headlines (11px, Versalien, gesperrt). */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn(LABEL, className)}>{children}</p>;
}
