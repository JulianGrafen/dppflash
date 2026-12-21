import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { LandingContent, Locale } from '@/data/landing/types';
import { PARTNER_LOGOS, PRESS_LOGOS, logoHeight, type TrustLogo } from '@/data/trust';
import { FOCUS_RING, LABEL, NUMERIC } from '../tokens';

interface TrustGridProps {
  trust: LandingContent['trust'];
  locale: Locale;
}

/**
 * Trust-Leiste in voller Breite: Presse und Partner in einer ruhigen Zeile.
 * Bewusst ohne Normen-Aufzählung – Details stehen auf der Security-Seite.
 */
export function TrustGrid({ trust, locale }: TrustGridProps) {
  return (
    <section aria-label={`${trust.pressTitle} · ${trust.partnersTitle}`} className="border-y border-line bg-surface">
      <div className="mx-auto w-full max-w-[96rem] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col items-center gap-8 py-8 md:flex-row md:justify-center md:gap-16">
          <LogoGroup title={trust.pressTitle} logos={PRESS_LOGOS} locale={locale} hint={trust.externalHint} />
          <LogoGroup title={trust.partnersTitle} logos={PARTNER_LOGOS} locale={locale} hint={trust.externalHint} />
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
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-9">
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
