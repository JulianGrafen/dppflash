// Einheitliches Linien-Icon-Set. Inhalte referenzieren Icons nur über Schlüssel,
// damit Texte (DE/EN) frei von Komponenten-Imports bleiben.
import {
  Database,
  FileDown,
  FolderUp,
  Layers,
  Link2,
  QrCode,
  Scale,
  ScanSearch,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export const ICONS = {
  regulation: Scale,
  dataModel: Layers,
  qr: QrCode,
  export: FileDown,
  privacy: ShieldCheck,
  upload: FolderUp,
  extract: ScanSearch,
  supplierLink: Link2,
  sovereignty: Database,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICONS;

/** Einheitliche Strichstärke und Größe für alle Linien-Icons. */
export const ICON_PROPS = { strokeWidth: 1.5, 'aria-hidden': true } as const;
