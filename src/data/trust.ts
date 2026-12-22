// Vertrauensbelege der Website: Presse, Partner, Standards.
// Nur belegbare Einträge aufnehmen (siehe Projekt-Memory „Landing page trust claims“):
//  - Presse nur mit Link auf den Beitrag. Kölner Stadt-Anzeiger NICHT aufnehmen (am 21.12.2026 kurz
//    ergänzt und auf Wunsch wieder entfernt); der Beitrag betraf ein separates KI-Projekt des Teams.
//  - Keine Vanity-Awards, keine Verzeichnis-Badges. Partnerleiste über dem Footer zeigt nur PARTNER_LOGOS.
// Logos liegen monochrom (Navy, transparent) unter src/components/landing/assets.
import type { StaticImageData } from 'next/image';
import kutting from '@/components/landing/assets/partner-kutting.png';
import laraJohanna from '@/components/landing/assets/partner-lara-johanna.png';
import schukraft from '@/components/landing/assets/partner-schukraft.png';
import einslive from '@/components/landing/assets/press-1live.png';
import wdr from '@/components/landing/assets/press-wdr.png';
import { EXTERNAL } from './site';

export interface TrustLogo {
  /** Stabiler Schlüssel, zugleich React-Key. */
  id: string;
  name: string;
  logo: StaticImageData;
  /** Link zum Beitrag; ohne Link wird das Logo nicht verlinkt. */
  href?: string;
  /** Optionaler Zusatz neben dem Logo (z. B. Art des Presseberichts). */
  caption?: { de: string; en: string; fr: string };
}

/**
 * Optische Logo-Höhe in px: Jedes Logo bekommt etwa dieselbe Fläche, damit breite Wortmarken
 * (KStA) und kompakte Bildmarken (kutting.) gleich schwer wirken und die Reihe ruhig steht.
 */
export function logoHeight(logo: Pick<StaticImageData, 'width' | 'height'>, area = 2400, max = 40): number {
  const ratio = logo.width / logo.height;
  return Math.round(Math.min(max, Math.max(14, Math.sqrt(area / ratio))));
}

/** Medienberichte über DPP-Flash. Jeder Sender genau einmal. */
export const PRESS_LOGOS: TrustLogo[] = [
  {
    id: 'wdr',
    name: 'WDR',
    logo: wdr,
    href: EXTERNAL.wdrArticle,
  },
  {
    id: '1live',
    name: '1LIVE',
    logo: einslive,
    href: EXTERNAL.einslive,
  },
];

/**
 * Partner und Pilotkunden. Neue Einträge hier ergänzen – Logo als monochromes PNG
 * (transparent, Navy #0B1220) unter src/components/landing/assets/partner-*.png ablegen.
 */
export const PARTNER_LOGOS: TrustLogo[] = [
  {
    id: 'lara-johanna',
    name: 'Lara & Johanna',
    logo: laraJohanna,
    href: EXTERNAL.laraJohanna,
  },
  {
    id: 'kutting',
    name: 'kutting.',
    logo: kutting,
    href: EXTERNAL.kutting,
  },
  {
    id: 'schukraft',
    name: 'schukraft marketing',
    logo: schukraft,
    href: EXTERNAL.schukraft,
  },
];
