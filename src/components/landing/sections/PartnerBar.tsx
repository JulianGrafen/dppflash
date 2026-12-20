import { cn } from '@/lib/utils';
import type { Locale } from '@/data/landing/types';
import { DIRECTORY_BADGES, PARTNER_LOGOS } from '@/data/trust';
import { CONTAINER, FOCUS_RING, LABEL } from '../tokens';

const COPY = {
  de: { label: 'Partner und Verzeichnisse', partners: 'Partner', listed: 'Eingetragen in' },
  en: { label: 'Partners and directories', partners: 'Partners', listed: 'Listed on' },
  fr: { label: 'Partenaires et annuaires', partners: 'Partenaires', listed: 'Référencé sur' },
} satisfies Record<Locale, unknown>;

const LOGO_LINK = cn(
  'flex items-center rounded-ctl opacity-60 grayscale transition-opacity hover:opacity-100',
  FOCUS_RING,
);

/** Partnerleiste über dem Footer: Partnerlogos und Verzeichnis-Badges, einheitlich monochrom. */
export function PartnerBar({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <section aria-label={t.label} className="border-t border-line bg-surface py-8">
      <div className={cn(CONTAINER, 'flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10')}>
        <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-4">
          <p className={LABEL}>{t.partners}</p>
          {PARTNER_LOGOS.map((partner) => (
            <a key={partner.id} href={partner.href} target="_blank" rel="noopener noreferrer" className={LOGO_LINK}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={partner.logo.src} alt={partner.name} className="h-7 w-auto" loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:border-l lg:border-line lg:pl-10">
          <p className={LABEL}>{t.listed}</p>
          {DIRECTORY_BADGES.map((badge) => (
            <a key={badge.name} href={badge.href} target="_blank" rel="noopener noreferrer" className={LOGO_LINK}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={badge.src}
                alt={badge.name}
                className="h-8 w-auto max-w-[11rem] object-contain"
                loading="lazy"
                decoding="async"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
