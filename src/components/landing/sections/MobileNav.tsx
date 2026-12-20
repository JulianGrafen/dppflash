'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import type { SiteNavigation } from '@/data/navigation';
import { ICON_PROPS } from '../icons';
import { CONTAINER, FOCUS_RING, LABEL } from '../tokens';
import { ButtonLink } from '../ui/Button';
import { LanguageSwitch } from '../ui/LanguageSwitch';

interface MobileNavProps {
  navigation: SiteNavigation;
  header: LandingContent['header'];
  locale: LandingContent['locale'];
}

const ITEM = cn('block py-2.5 text-ink', FOCUS_RING);

/** Mobiles Menü (< xl): Gruppen als gegliederte Liste, darunter Service-Links, Sprache und Konto. */
export function MobileNav({ navigation, header, locale }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? header.menuClose : header.menuOpen}
        onClick={() => setOpen((value) => !value)}
        className={cn('flex size-10 items-center justify-center rounded-ctl border border-line text-ink', FOCUS_RING)}
      >
        {open ? <X {...ICON_PROPS} className="size-5" /> : <Menu {...ICON_PROPS} className="size-5" />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-surface"
      >
        <div className={cn(CONTAINER, 'py-4')}>
          <nav aria-label={header.navLabel}>
            <ul className="divide-y divide-line">
              {navigation.main.map((item) => (
                <li key={item.label} className="py-1.5">
                  {item.kind === 'link' ? (
                    <a href={item.href} onClick={close} className={cn(ITEM, 'font-medium')}>
                      {item.label}
                    </a>
                  ) : (
                    <>
                      <a href={item.intro.link.href} onClick={close} className={cn(ITEM, 'font-medium')}>
                        {item.label}
                      </a>
                      <ul className="mb-1.5 border-l border-line pl-4">
                        {item.items.map((link) => (
                          <li key={`${link.href}-${link.label}`}>
                            <a href={link.href} onClick={close} className={cn(ITEM, 'py-2 text-sm text-ink-muted')}>
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={navigation.utility.label} className="mt-2 border-t border-line pt-4">
            <p className={LABEL}>{navigation.serviceTitle}</p>
            <ul className="mt-1 grid grid-cols-2 gap-x-6">
              {navigation.utility.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={close} className={cn(ITEM, 'text-sm text-ink-muted')}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <LanguageSwitch current={locale} label={header.languageLabel} />
            <div className="flex items-center gap-2">
              <ButtonLink href={navigation.account.signIn.href} variant="secondary" onClick={close}>
                {navigation.account.signIn.label}
              </ButtonLink>
              <ButtonLink href={navigation.account.demo.href} onClick={close}>
                {navigation.account.demo.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
