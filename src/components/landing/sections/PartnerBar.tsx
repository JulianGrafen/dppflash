import { cn } from '@/lib/utils';
import type { Locale } from '@/data/landing/types';
import { DIRECTORY_BADGES, PARTNER_LOGOS, logoHeight } from '@/data/trust';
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
      <div className={cn(CONTAINER, 'flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10')}>
        <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-4">
          <p className={LABEL}>{t.partners}</p>
          {PARTNER_LOGOS.map((partner) => {
            const img = (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={partner.logo.src}
                alt={partner.name}
                style={{ height: logoHeight(partner.logo, 1600, 30) }}
                className="w-auto"
                loading="lazy"
                decoding="async"
              />
            );
            return partner.href ? (
              <a key={partner.id} href={partner.href} target="_blank" rel="noopener noreferrer" className={cn(LOGO_LINK, 'h-10')}>
                {img}
              </a>
            ) : (
              <span key={partner.id} className="flex h-10 items-center opacity-60 grayscale">
                {img}
              </span>
            );
          })}
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8 lg:border-l lg:border-line lg:pl-10">
          <p className={cn(LABEL, 'shrink-0')}>{t.listed}</p>
          {/* Festes Raster mit gleich großen Zellen: Badges unterschiedlicher Formate stehen bündig. */}
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {DIRECTORY_BADGES.map((badge) => (
              <li key={badge.name}>
                <a
                  href={badge.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(LOGO_LINK, 'h-10 w-36 justify-center')}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={badge.src}
                    alt={badge.name}
                    width={badge.width}
                    height={badge.height}
                    className={cn('h-8 w-full object-contain', badge.invert && 'invert')}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
