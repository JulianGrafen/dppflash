// Zentrale Design-Tokens (Klassen-Bausteine) der Website.
// Farben, Radien und Schriften liegen als Tailwind-Theme-Tokens in src/app/globals.css:
//   surface #FFFFFF · surface-muted #F6F7F9 · brand-deep #0B1220 · ink #0B1220 · ink-muted #475467
//   brand #0F2A4A (hover #163A66) · line #E4E7EC · rounded-ctl 3px · rounded-box 6px · tabular-nums IBM Plex Mono

/** Einheitliche Inhaltsbreite und seitliche Abstände (12-Spalten-Raster). */
export const CONTAINER = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10';

/** Fokus-Ring (WCAG 2.4.7) für alle interaktiven Elemente. */
export const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

/** Fokus-Ring auf der dunklen Fläche (Security-Panel). */
export const FOCUS_RING_INVERSE =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

/** Headlines: einfarbig, kräftig, enges Tracking. */
export const DISPLAY = 'font-semibold tracking-[-0.025em] text-ink text-balance';

/** Kategorie-Label: 11px, Versalien, gesperrt – ersetzt nummerierte Eyebrows. */
export const LABEL = 'text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted';

/** Monospace für Normen, IDs, Kennzahlen und Status-Codes. */
export const NUMERIC = 'tabular-nums';

/** Container mit Hairline-Rahmen, ohne Schatten. */
export const CARD = 'rounded-box border border-line bg-surface';

/** Eckiges Tag (Status, Norm, Kennzeichnung) mit 1px-Rahmen. */
export const TAG = 'inline-flex items-center gap-1.5 rounded-ctl border px-1.5 py-0.5 tabular-nums text-[11px] leading-4';

// Site-Konstanten liegen in src/data/site.ts und werden hier für bestehende Importe weitergereicht.
export * from '@/data/site';
