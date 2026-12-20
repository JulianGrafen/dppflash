// Kennzahlen-Leiste unter der Trust-Leiste.
// Nur belegbare Werte: Verordnungstext, Produktumfang oder vertragliche Zusagen – keine Kunden- oder Wachstumszahlen.
import type { Locale } from './landing/types';

export interface ProofPoint {
  /** Kennzahl in Monospace, z. B. „18.02.2027“. */
  value: string;
  label: string;
}

export interface ProofPointStripContent {
  /** Zugängliche Beschriftung der Leiste. */
  label: string;
  items: ProofPoint[];
}

export const PROOF_POINTS: Record<Locale, ProofPointStripContent> = {
  de: {
    label: 'Kennzahlen',
    items: [
      // Entspricht dem Pflichtfeld-Umfang des Musterpasses (hero.console.pass.total = 31).
      { value: '31+', label: 'Pflichtfelder nach Anhang XIII abgebildet' },
      { value: '18.02.2027', label: 'Stichtag EU-Batterieverordnung' },
      // Gleiche Stufen wie platform.snippets.access: Recycler fallen unter „berechtigtes Interesse“.
      { value: '3', label: 'Zugriffsstufen: Öffentlichkeit, berechtigtes Interesse (z. B. Recycler), Behörden' },
      { value: '100 %', label: 'Offener Datenexport (JSON-LD / CSV)' },
    ],
  },
  en: {
    label: 'Key figures',
    items: [
      { value: '31+', label: 'Mandatory fields under Annex XIII mapped' },
      { value: '18.02.2027', label: 'EU Battery Regulation deadline' },
      { value: '3', label: 'Access levels: public, legitimate interest (e.g. recyclers), authorities' },
      { value: '100 %', label: 'Open data export (JSON-LD / CSV)' },
    ],
  },
  fr: {
    label: 'Chiffres clés',
    items: [
      { value: '31+', label: 'Champs obligatoires de l’annexe XIII couverts' },
      { value: '18.02.2027', label: 'Échéance du règlement européen sur les batteries' },
      { value: '3', label: 'Niveaux d’accès : public, intérêt légitime (par ex. recycleurs), autorités' },
      { value: '100 %', label: 'Export ouvert des données (JSON-LD / CSV)' },
    ],
  },
};
