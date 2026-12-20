'use client';

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NavItem, SiteNavigation } from '@/data/navigation';
import { ICON_PROPS } from '../icons';
import { FOCUS_RING, LABEL } from '../tokens';

const TOP_LINK = cn(
  'inline-flex items-center gap-1 rounded-ctl text-[0.9375rem] font-medium text-ink-muted transition-colors hover:text-ink',
  FOCUS_RING,
);

interface MainNavProps {
  navigation: Pick<SiteNavigation, 'main' | 'submenuLabel'>;
  label: string;
}

/**
 * Desktop-Hauptnavigation (ab xl). Gruppen öffnen ein schlichtes Dropdown nach dem
 * Disclosure-Muster: Schalter mit aria-expanded, Escape schließt und setzt den Fokus zurück,
 * Pfeiltasten bewegen den Fokus innerhalb des Panels, Verlassen per Tab schließt.
 */
export function MainNav({ navigation, label }: MainNavProps) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openGroup) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [openGroup]);

  return (
    <nav ref={navRef} aria-label={label} className="hidden xl:block">
      <ul className="flex items-center gap-7">
        {navigation.main.map((item) => (
          <li key={item.label} className="relative">
            {item.kind === 'link' ? (
              <a href={item.href} className={TOP_LINK}>
                {item.label}
              </a>
            ) : (
              <NavGroup
                item={item}
                submenuLabel={navigation.submenuLabel}
                open={openGroup === item.label}
                onOpenChange={(open) => setOpenGroup(open ? item.label : null)}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

interface NavGroupProps {
  item: Extract<NavItem, { kind: 'group' }>;
  submenuLabel: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function NavGroup({ item, submenuLabel, open, onOpenChange }: NavGroupProps) {
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  /** Zeigertyp des letzten Klicks: Mit der Maus ist das Panel per Hover schon offen. */
  const lastPointerType = useRef<string>('');

  /** Maus: Klick öffnet nur (sonst schlösse er das per Hover geöffnete Panel). Touch & Tastatur: umschalten. */
  const onTriggerClick = () => {
    onOpenChange(lastPointerType.current === 'mouse' ? true : !open);
    lastPointerType.current = '';
  };

  const focusLink = (index: number) => {
    const nodes = panelRef.current?.querySelectorAll<HTMLAnchorElement>('a');
    if (!nodes?.length) return;
    nodes[(index + nodes.length) % nodes.length].focus();
  };

  const openAndFocus = (index: number) => {
    onOpenChange(true);
    // Panel ist erst nach dem Re-Render sichtbar.
    requestAnimationFrame(() => focusLink(index));
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openAndFocus(0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openAndFocus(-1);
    }
  };

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const nodes = Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
    const current = nodes.indexOf(document.activeElement as HTMLAnchorElement);
    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        onOpenChange(false);
        triggerRef.current?.focus();
        break;
      case 'ArrowDown':
        event.preventDefault();
        focusLink(current + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusLink(current - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusLink(0);
        break;
      case 'End':
        event.preventDefault();
        focusLink(-1);
        break;
    }
  };

  /** Schließt, sobald der Fokus die Gruppe (Schalter + Panel) verlässt. */
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onOpenChange(false);
  };

  return (
    <div
      onBlur={onBlur}
      onPointerEnter={(event) => event.pointerType === 'mouse' && onOpenChange(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && onOpenChange(false)}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${submenuLabel} ${item.label}`}
        onPointerDown={(event) => (lastPointerType.current = event.pointerType)}
        onClick={onTriggerClick}
        onKeyDown={onTriggerKeyDown}
        className={cn(TOP_LINK, open && 'text-ink')}
      >
        {item.label}
        <ChevronDown
          {...ICON_PROPS}
          className={cn('size-3.5 transition-transform duration-150', open && 'rotate-180')}
        />
      </button>

      {/* Oberer Innenabstand überbrückt den Weg zum Panel, damit es beim Überfahren mit der Maus offen bleibt. */}
      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        onKeyDown={onPanelKeyDown}
        className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-[1.375rem]"
      >
        <div className="grid w-[38rem] grid-cols-[13rem_minmax(0,1fr)] overflow-hidden rounded-ctl border border-line bg-surface">
          {/* Einordnung: Gruppe, ein Satz, Link zur Übersicht */}
          <div className="flex flex-col border-r border-line bg-surface-muted p-5">
            <p className={LABEL}>{item.label}</p>
            <p className="mt-2 text-sm leading-snug text-ink">{item.intro.text}</p>
            <a
              href={item.intro.link.href}
              onClick={() => onOpenChange(false)}
              className={cn(
                'group mt-auto inline-flex items-center gap-1 self-start rounded-ctl pt-5 text-sm font-medium text-brand hover:text-brand-hover',
                FOCUS_RING,
              )}
            >
              {item.intro.link.label}
              <ArrowRight {...ICON_PROPS} className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Ziele: nur Bezeichnungen */}
          <ul className="p-2">
            {item.items.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => onOpenChange(false)}
                  className={cn(
                    'group flex items-center justify-between gap-3 rounded-ctl px-3 py-2.5 transition-colors hover:bg-surface-muted focus-visible:bg-surface-muted',
                    FOCUS_RING,
                    'focus-visible:-outline-offset-2',
                  )}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-ink">{link.label}</span>
                    {link.description && (
                      <span className="mt-0.5 block text-[13px] font-normal leading-snug text-ink-muted">{link.description}</span>
                    )}
                  </span>
                  <ArrowRight
                    {...ICON_PROPS}
                    className="size-3.5 shrink-0 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
