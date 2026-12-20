// Dekoratives, deterministisches QR-Motiv für die Produktvorschau.
// Bewusst kein scanbarer Code: Der echte Beispielpass ist über den Hero-CTA verlinkt.

const SIZE = 25;
const FINDER = 7;
const FINDER_ORIGINS: [number, number][] = [
  [0, 0],
  [SIZE - FINDER, 0],
  [0, SIZE - FINDER],
];

const inFinderZone = (x: number, y: number) =>
  FINDER_ORIGINS.some(([fx, fy]) => x >= fx - 1 && x <= fx + FINDER && y >= fy - 1 && y <= fy + FINDER);

const isFinderModule = (x: number, y: number) =>
  FINDER_ORIGINS.some(([fx, fy]) => {
    const dx = x - fx;
    const dy = y - fy;
    if (dx < 0 || dy < 0 || dx >= FINDER || dy >= FINDER) return false;
    const ring = Math.min(dx, dy, FINDER - 1 - dx, FINDER - 1 - dy);
    return ring !== 1;
  });

/** Pseudozufällig, aber stabil zwischen Server- und Client-Render. */
const isDataModule = (x: number, y: number) => ((x * 73 + y * 151 + x * y * 19) ^ (x + y * 7)) % 7 < 3;

const PATH = Array.from({ length: SIZE * SIZE }, (_, i) => [i % SIZE, Math.floor(i / SIZE)] as const)
  .filter(([x, y]) => (inFinderZone(x, y) ? isFinderModule(x, y) : isDataModule(x, y)))
  .map(([x, y]) => `M${x} ${y}h1v1h-1z`)
  .join('');

export function QrGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} className={className} aria-hidden="true" shapeRendering="crispEdges">
      <rect x="-1" y="-1" width={SIZE + 2} height={SIZE + 2} fill="#fff" />
      <path d={PATH} className="fill-ink" />
    </svg>
  );
}
