// Vertrauensbelege der Website: Presse, Partner, Standards.
// Nur belegbare Einträge aufnehmen (siehe Projekt-Memory „Landing page trust claims“):
//  - Presse nur mit Link auf den Beitrag. Kölner Stadt-Anzeiger auf ausdrücklichen Wunsch (21.12.2026)
//    wieder aufgenommen; der Beitrag (03.02.2026) betraf ein separates KI-Projekt des Teams,
//    siehe blog/dpp-flash-koelner-stadt-anzeiger-2026/.
//  - Keine Vanity-Awards. Verzeichnis-Einträge nur in der Partnerleiste über dem Footer (DIRECTORY_BADGES).
// Logos liegen monochrom (Navy, transparent) unter src/components/landing/assets.
import type { StaticImageData } from 'next/image';
import kutting from '@/components/landing/assets/partner-kutting.png';
import laraJohanna from '@/components/landing/assets/partner-lara-johanna.png';
import schukraft from '@/components/landing/assets/partner-schukraft.png';
import einslive from '@/components/landing/assets/press-1live.png';
import ksta from '@/components/landing/assets/press-ksta.png';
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
  {
    id: 'ksta',
    name: 'Kölner Stadt-Anzeiger',
    logo: ksta,
    href: EXTERNAL.kstaArticle,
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
  },
];

/** Verzeichnis-Badge (externes Bild des Anbieters), in der Partnerleiste monochrom dargestellt. */
export interface DirectoryBadge {
  name: string;
  href: string;
  src: string;
  width: number;
  height: number;
  /** Badge nur für dunkle Flächen verfügbar (weiße Schrift): auf Weiß invertiert darstellen. */
  invert?: boolean;
}

/** Einträge aus der alten Website-Version („Eingetragen in“). */
export const DIRECTORY_BADGES: DirectoryBadge[] = [
  { name: 'TinyLaunch', href: 'https://tinylaunch.com', src: 'https://tinylaunch.com/tinylaunch_badge_1.svg', width: 280, height: 64 },
  { name: 'Fazier', href: 'https://fazier.com/launches/dppflash.de', src: 'https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=dark', width: 250, height: 56 },
  { name: 'StartupBase', href: 'https://startupbase.io/products/dpp-flash', src: 'https://statics.startupbase.io/site/badges/featured-on-sb-dark.svg', width: 200, height: 55, invert: true },
  { name: 'LaunchNest', href: 'https://launchnest.io/p/dpp-l-sung-f-r-kmu-digitaler-produktpass-einfach-erstellen', src: 'https://launchnest.io/badge/dpp-l-sung-f-r-kmu-digitaler-produktpass-einfach-erstellen.svg?variant=featured', width: 220, height: 56 },
  { name: 'Nick Launches', href: 'https://nicklaunches.com/products/dpp-flash/', src: 'https://nicklaunches.com/badges/featured-dark.png', width: 244, height: 56 },
  { name: 'Twelve Tools', href: 'https://twelve.tools', src: 'https://twelve.tools/badge1-light.svg', width: 148, height: 40 },
  { name: 'Expertenmarkt', href: 'https://www.expertenmarkt.de/experte/dpp-flash-kall', src: '/assets/expertenmarkt-logo.png', width: 72, height: 72 },
  { name: 'webwiki', href: 'https://webwiki.de/dppflash.de', src: 'https://webwiki.de/siegel.webp', width: 150, height: 150 },
];
