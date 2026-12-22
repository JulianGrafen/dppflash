'use client';

import Image, { type StaticImageData } from 'next/image';
import { BatteryCharging, Factory, Shirt, Smartphone, Sofa, type LucideIcon } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import type { ProductGroupCard, ProductGroupKey, ProductRangeContent } from '@/data/product-range';
import { ICON_PROPS } from '../icons';
import { FOCUS_RING, FOCUS_RING_INVERSE, TAG } from '../tokens';

const GROUP_ICONS: Record<ProductGroupKey, LucideIcon> = {
  batteries: BatteryCharging,
  textiles: Shirt,
  electronics: Smartphone,
  steel: Factory,
  furniture: Sofa,
};

/** Dauer, in der die vordere Karte nach links aus dem Stapel gleitet. */
const EXIT_MS = 520;
/** Abstand zwischen zwei automatischen Wechseln. */
const AUTOPLAY_MS = 3800;
/** Tiefe pro Stapel-Position (translateZ). */
const DEPTH_PX = 80;

interface ProductRangeSwapProps {
  content: Pick<ProductRangeContent, 'items' | 'note' | 'controlsLabel'>;
  images: Record<ProductGroupKey, StaticImageData>;
}

/**
 * Horizontaler Karten-Stapel: Die Karten staffeln sich nach rechts in die Tiefe,
 * die vordere Karte gleitet nach links hinaus und reiht sich hinten wieder ein.
 * Links steht dieselbe Auswahl als Liste – sie ist Steuerung und Textalternative zugleich.
 */
export function ProductRangeSwap({ content, images }: ProductRangeSwapProps) {
  const { items, note, controlsLabel } = content;
  const count = items.length;

  // order[slot] = Kartenindex; slot 0 ist vorn.
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [leaving, setLeaving] = useState<number[]>([]);
  const [entering, setEntering] = useState<number[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const busy = useRef(false);
  const orderRef = useRef(order);
  orderRef.current = order;
  const timers = useRef<number[]>([]);

  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const bringToFront = useCallback(
    (target: number) => {
      const current = orderRef.current;
      const steps = current.indexOf(target);
      if (steps <= 0 || busy.current) return;

      const moved = current.slice(0, steps);
      const next = [...current.slice(steps), ...moved];

      if (reducedMotion) {
        setOrder(next);
        return;
      }

      busy.current = true;
      setLeaving(moved);
      setOrder(next);

      timers.current.push(
        window.setTimeout(() => {
          // Ohne Transition hinter den Stapel setzen, dann im nächsten Frame einblenden.
          setLeaving([]);
          setEntering(moved);
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              setEntering([]);
              busy.current = false;
            }),
          );
        }, EXIT_MS),
      );
    },
    [reducedMotion],
  );

  const advance = useCallback(() => {
    const current = orderRef.current;
    if (current.length > 1) bringToFront(current[1]);
  }, [bringToFront]);

  // Automatischer Wechsel nur sichtbar, ohne Hover/Fokus und ohne reduzierte Bewegung.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || reducedMotion) return;
    const id = window.setInterval(advance, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [inView, paused, reducedMotion, advance]);

  const activeIndex = order[0];

  return (
    <div
      ref={rootRef}
      className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Steuerung + Textalternative */}
      <div className="order-2 lg:order-1 lg:col-span-5">
        <ul aria-label={controlsLabel} className="divide-y divide-line overflow-hidden rounded-box border border-line bg-surface">
          {items.map((item, i) => {
            const Icon = GROUP_ICONS[item.key];
            const active = i === activeIndex;
            return (
              <li key={item.key}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => bringToFront(i)}
                  className={cn(
                    'group relative flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors sm:px-5',
                    active ? 'bg-surface-muted' : 'hover:bg-surface-muted/60',
                    FOCUS_RING,
                    'focus-visible:-outline-offset-2',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-y-0 left-0 w-0.5 bg-brand transition-opacity',
                      active ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                  <Icon {...ICON_PROPS} className={cn('size-5 shrink-0', active ? 'text-brand' : 'text-ink-muted')} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.9375rem] font-semibold text-ink">{item.name}</span>
                    <span className="block truncate text-[13px] text-ink-muted">{item.examples}</span>
                  </span>
                  <GroupStatus item={item} />
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-[13px] leading-5 text-ink-muted">{note}</p>
      </div>

      {/* Bühne mit horizontalem Karten-Stapel */}
      <div className="order-1 lg:order-2 lg:col-span-7">
        <div
          className={cn(
            'relative overflow-hidden rounded-box border border-line bg-surface [container-type:inline-size]',
            '[--dx:18px] sm:[--dx:34px] lg:[--dx:40px] xl:[--dx:48px]',
          )}
        >
          {/* dezentes Raster als Bühnenboden */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.6] [background-image:linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]"
          />
          <div
            className="relative cursor-pointer select-none [perspective:1600px]"
            style={
              {
                '--card-w': `calc(100cqw - ${count - 1} * var(--dx) - 2.5rem)`,
                height: 'calc((100cqw - 4 * var(--dx) - 2.5rem) * 0.78 + 4.5rem)',
              } as CSSProperties
            }
            onClick={advance}
          >
            {items.map((item, i) => (
              <SwapCard
                key={item.key}
                item={item}
                image={images[item.key]}
                slot={order.indexOf(i)}
                count={count}
                isLeaving={leaving.includes(i)}
                isEntering={entering.includes(i)}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>

          {/* Fortschrittspunkte */}
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
            {items.map((item, i) => (
              <button
                key={item.key}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={(e) => {
                  e.stopPropagation();
                  bringToFront(i);
                }}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === activeIndex ? 'w-5 bg-brand' : 'w-1.5 bg-line-strong hover:bg-ink-muted',
                  FOCUS_RING_INVERSE,
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface SwapCardProps {
  item: ProductGroupCard;
  image: StaticImageData;
  slot: number;
  count: number;
  isLeaving: boolean;
  isEntering: boolean;
  reducedMotion: boolean;
}

function SwapCard({ item, image, slot, count, isLeaving, isEntering, reducedMotion }: SwapCardProps) {
  const Icon = GROUP_ICONS[item.key];
  const slotTransform = `translate3d(calc(${slot} * var(--dx)), -50%, ${-slot * DEPTH_PX}px) rotateY(-9deg)`;

  let style: CSSProperties;
  if (isLeaving) {
    style = {
      transform: 'translate3d(calc(-100% - 3rem), -50%, 40px) rotateY(-9deg) rotateZ(-4deg)',
      opacity: 0,
      zIndex: count + 1,
      transition: `transform ${EXIT_MS}ms cubic-bezier(0.55, 0, 0.8, 0.35), opacity ${EXIT_MS}ms ease-in`,
    };
  } else if (isEntering) {
    style = {
      transform: `translate3d(calc(${slot} * var(--dx) + 4rem), -50%, ${-slot * DEPTH_PX}px) rotateY(-9deg)`,
      opacity: 0,
      zIndex: count - slot,
      transition: 'none',
    };
  } else {
    style = {
      transform: slotTransform,
      opacity: 1,
      zIndex: count - slot,
      transition: reducedMotion
        ? 'none'
        : `transform 760ms cubic-bezier(0.22, 1, 0.36, 1) ${slot * 45}ms, opacity 500ms ease-out`,
    };
  }

  const front = slot === 0 && !isLeaving;

  return (
    <figure
      aria-hidden={!front}
      className="absolute left-5 top-1/2 m-0 flex w-[var(--card-w)] max-w-[34rem] flex-col overflow-hidden rounded-[10px] border border-line bg-surface shadow-[0_24px_50px_-24px_rgb(11_18_32/0.35)] [transform-style:preserve-3d] [will-change:transform]"
      style={style}
    >
      <figcaption className="flex h-10 shrink-0 items-center gap-2.5 border-b border-line px-3.5 text-ink sm:h-11">
        <Icon {...ICON_PROPS} className="size-4 shrink-0 text-ink-muted" />
        <span className="truncate text-sm font-medium">{item.name}</span>
        <span className="ml-auto hidden text-[11px] tabular-nums text-ink-muted sm:inline">{item.legalBasis}</span>
      </figcaption>
      <div className="relative aspect-[16/10]">
        <Image
          src={image}
          alt={front ? item.imageAlt : ''}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 34rem, 80vw"
          className="object-cover"
          draggable={false}
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3.5 pb-3 pt-10">
          <span className="truncate text-[13px] text-white/85">{item.examples}</span>
          <GroupStatus item={item} inverse />
        </div>
        {/* hintere Karten leicht abdunkeln */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-surface transition-opacity duration-700"
          style={{ opacity: Math.min(slot * 0.14, 0.6) }}
        />
      </div>
    </figure>
  );
}

function GroupStatus({ item, inverse = false }: { item: ProductGroupCard; inverse?: boolean }) {
  const available = item.status === 'available';
  return (
    <span
      className={cn(
        TAG,
        'shrink-0 whitespace-nowrap',
        inverse
          ? available
            ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-100'
            : 'border-white/20 bg-white/10 text-white/80'
          : available
            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
            : 'border-line-strong bg-surface-muted text-ink-muted',
      )}
    >
      <span
        aria-hidden="true"
        className={cn('size-1.5 rounded-[1px]', available ? 'bg-emerald-500' : inverse ? 'bg-white/50' : 'bg-slate-400')}
      />
      {item.statusLabel}
    </span>
  );
}
