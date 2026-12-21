import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Locale } from '@/data/landing/types';
import type { SiteNavigation } from '@/data/navigation';
import { ICON_PROPS } from '../icons';
import { CONTAINER, FOCUS_RING, NUMERIC, ROUTES } from '../tokens';

const LANGUAGES: { locale: Locale; short: string; name: string }[] = [
  { locale: 'de', short: 'DE', name: 'Deutsch' },
  { locale: 'en', short: 'EN', name: 'English' },
  { locale: 'fr', short: 'FR', name: 'Français' },
];

const UTILITY_LINK = cn('rounded-ctl text-ink-muted transition-colors hover:text-ink', FOCUS_RING);

interface UtilityBarProps {
  utility: SiteNavigation['utility'];
  locale: Locale;
  languageLabel: string;
}

/** Schmale Service-Leiste (32px) über der Hauptnavigation, erst ab md: Regulierungshinweis links, Service-Links rechts. */
export function UtilityBar({ utility: { label, notice, links }, locale, languageLabel }: UtilityBarProps) {
  return (
    <div className="hidden border-b border-line bg-surface-muted text-xs md:block">
      <div className={cn(CONTAINER, 'flex h-8 items-center justify-between gap-6')}>
        <a href={notice.href} className={cn('group flex min-w-0 items-center gap-2', UTILITY_LINK)}>
          <span className={cn(NUMERIC, 'truncate text-ink')}>
            <span className="hidden md:inline">{notice.text}</span>
            <span className="md:hidden">{notice.short}</span>
          </span>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <span className="flex shrink-0 items-center gap-1 font-medium text-brand group-hover:text-brand-hover">
            {notice.cta}
            <ArrowRight {...ICON_PROPS} className="size-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </a>

        <div className="hidden items-center gap-5 lg:flex">
          <nav aria-label={label}>
            <ul className="flex items-center gap-5">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={UTILITY_LINK}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={languageLabel} className="border-l border-line pl-5">
            <ul className={cn(NUMERIC, 'flex items-center gap-1.5')}>
              {LANGUAGES.map(({ locale: lang, short, name }, index) => (
                <li key={lang} className="flex items-center gap-1.5">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-line-strong">
                      |
                    </span>
                  )}
                  <a
                    href={ROUTES.home[lang]}
                    hrefLang={lang}
                    lang={lang}
                    title={name}
                    aria-current={lang === locale ? 'page' : undefined}
                    className={cn(UTILITY_LINK, lang === locale && 'font-semibold text-ink')}
                  >
                    {short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
