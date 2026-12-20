import { cn } from '@/lib/utils';
import type { StandardMark as StandardMarkKey } from '@/data/landing/types';
import { ICONS, ICON_PROPS } from '../icons';

/** Zwölf Sterne im Kreis (monochrom, currentColor) – Symbol für EU-Recht, ohne Flaggenfarben. */
export function EuStars({ className }: { className?: string }) {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * Math.PI) / 6;
    return { x: 12 + 8.5 * Math.sin(angle), y: 12 - 8.5 * Math.cos(angle) };
  });
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      {stars.map(({ x, y }, i) => (
        <path
          key={i}
          transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(1.6)`}
          d="M0,-1 L0.225,-0.309 L0.951,-0.309 L0.363,0.118 L0.588,0.809 L0,0.382 L-0.588,0.809 L-0.363,0.118 L-0.951,-0.309 L-0.225,-0.309 Z"
        />
      ))}
    </svg>
  );
}

const ICON_BY_MARK = {
  dataModel: ICONS.dataModel,
  qr: ICONS.qr,
  privacy: ICONS.privacy,
  export: ICONS.export,
} as const;

/**
 * Monochromes Piktogramm einer Norm in einer quadratischen 1px-Kachel.
 * Bewusst keine Organisationslogos (DIN, DKE, ISO, GS1): deren Marken sind geschützt
 * und würden eine Zertifizierung bzw. Mitgliedschaft suggerieren.
 */
export function StandardMark({ mark, className }: { mark: StandardMarkKey; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('flex size-9 shrink-0 items-center justify-center rounded-ctl border border-line text-ink', className)}
    >
      {mark === 'eu' ? (
        <EuStars className="size-5" />
      ) : (
        (() => {
          const Icon = ICON_BY_MARK[mark];
          return <Icon {...ICON_PROPS} className="size-[18px]" />;
        })()
      )}
    </span>
  );
}
