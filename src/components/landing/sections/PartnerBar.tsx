import { cn } from '@/lib/utils';
import type { Locale } from '@/data/landing/types';
import { PARTNER_LOGOS, logoHeight } from '@/data/trust';
import { CONTAINER, FOCUS_RING, LABEL } from '../tokens';

const COPY = {
  de: { partners: 'Partner' },
  en: { partners: 'Partners' },
  fr: { partners: 'Partenaires' },
} satisfies Record<Locale, unknown>;

/** Schlanke Partnerleiste über dem Footer: nur Partnerlogos, einheitlich monochrom. */
export function PartnerBar({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <section aria-label={t.partners} className="border-t border-line bg-surface py-8">
      <div className={cn(CONTAINER, 'flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-10')}>
        <p className={LABEL}>{t.partners}</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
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
            return (
              <li key={partner.id} className="flex h-10 items-center">
                {partner.href ? (
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn('flex items-center rounded-ctl opacity-60 transition-opacity hover:opacity-100', FOCUS_RING)}
                  >
                    {img}
                  </a>
                ) : (
                  <span className="flex items-center opacity-60">{img}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
