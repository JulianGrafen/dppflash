'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RoleTabsContent } from '@/data/roles';
import { ICON_PROPS } from '../icons';
import { ANCHORS, CARD, FOCUS_RING, LABEL } from '../tokens';

/**
 * Rollen-Umschalter nach WAI-ARIA Tabs (automatische Aktivierung):
 * Pfeiltasten links/rechts, Pos1/Ende; nur der aktive Tab ist per Tab-Taste erreichbar.
 */
export function RoleTabs({ content }: { content: RoleTabsContent }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const count = content.tabs.length;

  const select = (index: number) => {
    const next = (index + count) % count;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(count - 1),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <article
      id={ANCHORS.roles}
      aria-labelledby={`${baseId}-title`}
      className={cn(CARD, 'mt-6 scroll-mt-20')}
    >
      <div className="flex flex-col gap-4 border-b border-line px-5 pt-5 sm:px-8 sm:pt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="lg:pb-4">
          <p className={LABEL}>{content.label}</p>
          <h3 id={`${baseId}-title`} className="mt-2 text-lg font-semibold tracking-tight text-ink text-balance">
            {content.title}
          </h3>
        </div>

        <div
          role="tablist"
          aria-labelledby={`${baseId}-title`}
          onKeyDown={onKeyDown}
          className="flex flex-wrap gap-2 pb-5 lg:-mb-px lg:flex-nowrap lg:gap-6 lg:pb-0"
        >
          {content.tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  // Mobil: umbrechende Pill-Buttons; ab lg: Unterstrich-Tabs.
                  'rounded-full border px-4 py-2 text-[15px] font-medium transition-colors',
                  'lg:shrink-0 lg:whitespace-nowrap lg:rounded-none lg:border-0 lg:border-b-2 lg:px-0 lg:pb-3 lg:pt-1 lg:text-sm',
                  selected
                    ? 'border-brand bg-brand text-white lg:border-brand lg:bg-transparent lg:text-ink'
                    : 'border-line-strong bg-surface text-ink-muted hover:text-ink lg:border-transparent',
                  FOCUS_RING,
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {content.tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={index !== active}
          tabIndex={0}
          className={cn('px-5 py-6 sm:px-8', FOCUS_RING, 'focus-visible:-outline-offset-2')}
        >
          <ul className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-3">
            {tab.points.map((point) => (
              <li key={point} className="flex gap-3 text-base leading-relaxed text-ink-muted md:text-[0.9375rem]">
                <Check {...ICON_PROPS} strokeWidth={2} className="mt-1 size-4 shrink-0 text-brand" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}
