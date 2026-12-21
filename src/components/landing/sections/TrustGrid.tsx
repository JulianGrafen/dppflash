import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { LandingContent, Locale, StandardItem } from '@/data/landing/types';
import { PARTNER_LOGOS, PRESS_LOGOS, logoHeight, type TrustLogo } from '@/data/trust';
import { FOCUS_RING, LABEL, NUMERIC } from '../tokens';
import { StandardMark } from '../ui/StandardMark';

interface TrustGridProps {
  trust: LandingContent['trust'];
  standards: StandardItem[];
  locale: Locale;
}

/**
 * Trust-Leiste in voller Breite: oben Presse & Partner, darunter die Standards als offene Reihe.
 * Nur eine Trennlinie zwischen beiden Zeilen.
 */
export function TrustGrid({ trust, standards, locale }: TrustGridProps) {
  return (
    <section aria-label={`${trust.pressTitle} · ${trust.partnersTitle} · ${trust.standardsTitle}`} className="border-y border-line bg-surface">
      <div className="mx-auto w-full max-w-[96rem] px-5 sm:px-8 lg:px-12">
        {/* Zeile 1: Presse & Partner */}
        <div className="flex flex-col items-center gap-6 py-8 md:flex-row md:justify-center md:gap-16">
          <LogoGroup title={trust.pressTitle} logos={PRESS_LOGOS} locale={locale} hint={trust.externalHint} />
          <LogoGroup title={trust.partnersTitle} logos={PARTNER_LOGOS} locale={locale} hint={trust.externalHint} />
        </div>

        {/* Zeile 2: Regulatorische und technische Standards */}
        <div className="border-t border-line py-8">
          <h2 className={LABEL}>{trust.standardsTitle}</h2>
          <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {standards.map((item) => (
              <li key={item.code} className="flex items-start gap-3">
                <StandardMark mark={item.mark} />
                <div className="min-w-0">
                  <p className={cn(NUMERIC, 'text-sm font-medium text-ink')}>{item.code}</p>
                  <p className="mt-1 text-[13px] leading-snug text-ink-muted">{item.short}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

interface LogoGroupProps {
  title: string;
  logos: TrustLogo[];
  locale: Locale;
  hint: string;
  className?: string;
}

function LogoGroup({ title, logos, locale, hint, className }: LogoGroupProps) {
  return (
    <div className={cn('flex flex-col items-center gap-4 sm:flex-row sm:gap-8', className)}>
      <h2 className={cn(LABEL, 'shrink-0 leading-10')}>{title}</h2>
      <ul className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
        {logos.map((item) => (
          <li key={item.id}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn('group flex items-center gap-3 rounded-ctl', FOCUS_RING)}
              >
              {/* Einheitliche Logo-Box (h-10, mittig); Logo-Höhe optisch nach Fläche ausgeglichen */}
              <span className="flex h-10 items-center">
                <Image
                  src={item.logo}
                  alt={item.name}
                  style={{ height: logoHeight(item.logo) }}
                  className="w-auto object-contain opacity-80 transition-opacity group-hover:opacity-100"
                />
              </span>
              {item.caption ? (
                <span className={cn(NUMERIC, 'hidden text-[11px] leading-tight text-ink-muted lg:block')}>
                  {item.caption[locale]}
                  <span className="sr-only"> {hint}</span>
                </span>
              ) : (
                <span className="sr-only">{hint}</span>
              )}
              </a>
            ) : (
              <span className="group flex items-center gap-3">
                <span className="flex h-10 items-center">
                  <Image
                    src={item.logo}
                    alt={item.name}
                    style={{ height: logoHeight(item.logo) }}
                    className="w-auto object-contain opacity-80"
                  />
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
