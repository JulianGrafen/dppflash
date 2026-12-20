import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import officeNight from '../assets/hero/office-night.jpg';
import { ICON_PROPS } from '../icons';
import { ANCHORS, CONTAINER, DISPLAY, FOCUS_RING, NUMERIC, ROUTES, anchor } from '../tokens';
import { ButtonLink } from '../ui/Button';
import { HeroBackdrop, HeroImageMobile } from '../ui/HeroBackdrop';
import { ComplianceConsole } from './ComplianceConsole';

interface HeroProps {
  hero: LandingContent['hero'];
}

/** Strenges 2-Spalten-Raster: Norm, Versprechen und Belege links – Systemansicht rechts. */
export function Hero({ hero }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-surface py-12 sm:py-16 lg:py-20">
      <HeroBackdrop image={officeNight} />
      <div className={cn(CONTAINER, 'grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10')}>
        <div className="lg:col-span-6 xl:pr-6">
          <RegulationBanner text={hero.normTag} />
          <h1
            id="hero-title"
            className={cn('mt-6 text-[2.5rem] leading-[1.05] sm:text-[3.25rem] xl:text-[3.75rem]', DISPLAY, 'tracking-[-0.035em]')}
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-ink [text-shadow:0_0_14px_rgb(255_255_255),0_0_4px_rgb(255_255_255)]">{hero.subline}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={anchor(ANCHORS.contact)} size="lg">
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href={ROUTES.samplePass} variant="secondary" size="lg">
              {hero.secondaryCta}
            </ButtonLink>
          </div>

          <ResultBar items={hero.results} />
        </div>

        <HeroImageMobile image={officeNight} />

        <div className="flex lg:col-span-6 lg:justify-end">
          <ComplianceConsole console={hero.console} />
        </div>
      </div>
    </section>
  );
}

/**
 * Resultat-Liste unter den CTAs: drei bündige Einzeiler mit dezentem Häkchen.
 * Gestapelt statt Fließzeile, damit kein ungleichmäßiger Umbruch (2 + 1) entsteht.
 */
function ResultBar({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-1.5 text-[13px] leading-5 text-ink-muted">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <Check {...ICON_PROPS} className="size-3.5 shrink-0 text-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** EUR-Lex: Verordnung (EU) 2023/1542 (Batterieverordnung). */
const REGULATION_URL = 'https://eur-lex.europa.eu/eli/reg/2023/1542/oj';

/** Banner über der Headline: EU-Flagge, Verordnung und Stichtag; verlinkt auf den Verordnungstext. */
function RegulationBanner({ text }: { text: string }) {
  const [regulation, ...rest] = text.split(' · ');
  return (
    <a
      href={REGULATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex max-w-full items-center gap-3 rounded-full border border-line-strong bg-surface/90 py-1 pl-1 pr-4 text-sm shadow-sm backdrop-blur transition-colors hover:border-brand',
        FOCUS_RING,
      )}
    >
      <EuFlag className="h-6 w-9 shrink-0 rounded-full" />
      <span className="truncate font-medium text-ink">{regulation}</span>
      {rest.length > 0 && (
        <>
          <span aria-hidden="true" className="h-4 w-px bg-line-strong" />
          <span className={cn(NUMERIC, 'truncate text-xs text-ink-muted')}>{rest.join(' · ')}</span>
        </>
      )}
    </a>
  );
}

/** Europaflagge: zwölf goldene Sterne im Kreis auf Blau. */
function EuFlag({ className }: { className?: string }) {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * Math.PI) / 6;
    return { x: 30 + 13 * Math.sin(angle), y: 20 - 13 * Math.cos(angle) };
  });
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" className={className}>
      <rect width="60" height="40" fill="#003399" />
      {stars.map(({ x, y }, i) => (
        <path
          key={i}
          transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(2.4)`}
          d="M0,-1 L0.225,-0.309 L0.951,-0.309 L0.363,0.118 L0.588,0.809 L0,0.382 L-0.588,0.809 L-0.363,0.118 L-0.951,-0.309 L-0.225,-0.309 Z"
          fill="#FFCC00"
        />
      ))}
    </svg>
  );
}
