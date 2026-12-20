// Vertrauensbelege der Website: Presse, Partner, Standards.
// Nur belegbare Einträge aufnehmen (siehe Projekt-Memory „Landing page trust claims“):
//  - Presse nur, wenn der Beitrag tatsächlich DPP-Flash betrifft.
//    Kölner Stadt-Anzeiger NICHT aufnehmen: Der Beitrag (03.02.2026) betraf ein separates KI-Projekt,
//    siehe blog/dpp-flash-koelner-stadt-anzeiger-2026/.
//  - Keine Vanity-Awards, keine Verzeichnisse, keine Affiliate-Programme.
// Logos liegen monochrom (Navy, transparent) unter src/components/landing/assets.
import type { StaticImageData } from 'next/image';
import kutting from '@/components/landing/assets/partner-kutting.png';
import laraJohanna from '@/components/landing/assets/partner-lara-johanna.png';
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
  caption?: { de: string; en: string };
}

/** Medienberichte über DPP-Flash. Jeder Sender genau einmal. */
export const PRESS_LOGOS: TrustLogo[] = [
  {
    id: 'wdr',
    name: 'WDR',
    logo: wdr,
    href: EXTERNAL.wdrArticle,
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
];
