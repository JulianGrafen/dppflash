import type { ReactNode } from 'react';
import type { StaticImageData } from 'next/image';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BreadcrumbJsonLd } from '@/app/_components/seo/BreadcrumbJsonLd';
import type { Link } from '@/data/landing/types';
import { ICON_PROPS } from '../icons';
import { CONTAINER, DISPLAY, FOCUS_RING } from '../tokens';
import { Label } from '../ui/EnterpriseSection';
import { HeroBackdrop, HeroImageMobile } from '../ui/HeroBackdrop';

interface PageHeroProps {
  /** Pfad ab der Startseite; das letzte Element ist die aktuelle Seite. */
  breadcrumb: Link[];
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** Kurze Fakten-Chips unter der Einleitung. */
  meta?: string[];
  /** Rechte Spalte (z. B. Kennzahlen oder ein Produktbild). */
  aside?: ReactNode;
  /** Optionales Hintergrundbild rechts, nach links und unten in Weiß ausgeblendet. */
  backdrop?: StaticImageData;
  children?: ReactNode;
}

/** Einheitlicher Kopf aller Unterseiten: Breadcrumb, Kategorie, Headline, Einleitung. */
export function PageHero({ breadcrumb, label, title, intro, actions, meta, aside, backdrop, children }: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className={cn('bg-surface pb-12 pt-8 sm:pb-16 sm:pt-10', backdrop && 'relative isolate overflow-hidden')}
    >
      {backdrop && <HeroBackdrop image={backdrop} />}
      <BreadcrumbJsonLd items={breadcrumb.map(({ label, href }) => ({ name: label, href }))} />

      <div className={cn(CONTAINER, 'relative')}>
        <Breadcrumb items={breadcrumb} />

        <div className={cn('mt-8 grid grid-cols-1 gap-10 sm:mt-10', aside && 'lg:grid-cols-12 lg:items-end lg:gap-12')}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
            <Label>{label}</Label>
            <h1
              id="page-title"
              className={cn('mt-4 text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.25rem]', DISPLAY, 'tracking-[-0.035em]')}
            >
              {title}
            </h1>
            {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{intro}</div>}
            {meta && meta.length > 0 && (
              <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums text-xs text-ink-muted">
                {meta.map((item, index) => (
                  <li key={item} className="flex items-center gap-3">
                    {index > 0 && <span aria-hidden="true" className="text-line-strong">/</span>}
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>

        {backdrop && <HeroImageMobile image={backdrop} className="mt-10" />}
        {children}
      </div>
    </section>
  );
}

function Breadcrumb({ items }: { items: Link[] }) {
  return (
    <nav aria-label="Brotkrumen">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
        {items.map(({ label, href }, index) => {
          const current = index === items.length - 1;
          return (
            <li key={href} className="flex items-center gap-1.5">
              {index > 0 && <ChevronRight {...ICON_PROPS} className="size-3.5 text-slate-400" />}
              {current ? (
                <span aria-current="page" className="line-clamp-1 text-ink">
                  {label}
                </span>
              ) : (
                <a href={href} className={cn('rounded-ctl hover:text-ink', FOCUS_RING)}>
                  {label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
