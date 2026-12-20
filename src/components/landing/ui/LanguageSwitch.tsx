import { cn } from '@/lib/utils';
import type { Locale } from '@/data/landing/types';
import { FOCUS_RING, ROUTES } from '../tokens';

const LANGUAGES: { locale: Locale; short: string; name: string }[] = [
  { locale: 'de', short: 'DE', name: 'Deutsch' },
  { locale: 'en', short: 'EN', name: 'English' },
  { locale: 'fr', short: 'FR', name: 'Français' },
];

interface LanguageSwitchProps {
  current: Locale;
  label: string;
  className?: string;
}

export function LanguageSwitch({ current, label, className }: LanguageSwitchProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center rounded-ctl border border-line p-0.5 text-sm font-medium">
        {LANGUAGES.map(({ locale, short, name }) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <a
                href={ROUTES.home[locale]}
                hrefLang={locale}
                lang={locale}
                aria-current={active ? 'page' : undefined}
                title={name}
                className={cn(
                  'block rounded-[2px] px-2.5 py-1 tabular-nums text-xs transition-colors',
                  active ? 'bg-surface-muted text-ink' : 'text-ink-muted hover:text-ink',
                  FOCUS_RING,
                )}
              >
                <abbr title={name} className="no-underline">
                  {short}
                </abbr>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
