import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import { NAVIGATION } from '@/data/navigation';
import { CONTAINER, FOCUS_RING, ROUTES } from '../tokens';
import { ButtonLink } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { MainNav } from './MainNav';
import { MobileNav } from './MobileNav';
import { UtilityBar } from './UtilityBar';
import madeInGermany from '../assets/badge-made-in-germany.png';

interface SiteHeaderProps {
  content: LandingContent;
}

/**
 * Kopfbereich: schmale Utility-Bar (scrollt mit) und darunter die fixierte Hauptnavigation.
 * Navigationsziele stammen aus src/data/navigation.ts.
 */
export function SiteHeader({ content: { header, locale } }: SiteHeaderProps) {
  const navigation = NAVIGATION[locale];
  const { signIn, demo } = navigation.account;

  return (
    <>
      <UtilityBar utility={navigation.utility} locale={locale} languageLabel={header.languageLabel} />
      <header className="sticky top-0 z-40 border-b border-line bg-surface">
        <div className={cn(CONTAINER, 'relative flex h-16 items-center justify-between gap-3 sm:gap-6')}>
          <div className="flex items-center gap-4">
            <Logo href={ROUTES.home[locale]} label={header.homeLabel} priority />
            <Image
              src={madeInGermany}
              alt="Software made in Germany"
              priority
              className="hidden h-10 w-auto border-l border-line pl-4 sm:block"
            />
          </div>

          <MainNav navigation={navigation} label={header.navLabel} />

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={signIn.href}
              className={cn(
                'hidden h-10 items-center rounded-ctl px-3 text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:inline-flex',
                FOCUS_RING,
              )}
            >
              {signIn.label}
            </a>
            <ButtonLink href={demo.href} className="px-3 sm:px-4">
              {demo.label}
            </ButtonLink>
            <MobileNav navigation={navigation} header={header} locale={locale} />
          </div>
        </div>
      </header>
    </>
  );
}
