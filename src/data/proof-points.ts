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
      { value: '31+', label: 'Pflichtangaben des Batteriepasses abgedeckt' },
      { value: '18.02.2027', label: 'Ab diesem Tag gilt die Pflicht' },
      // Recycler und Werkstätten fallen rechtlich unter „berechtigtes Interesse“.
      { value: '3', label: 'Sichtbarkeitsstufen: Öffentlichkeit, Recycler & Werkstätten, Behörden' },
      { value: '100 %', label: 'Ihrer Daten jederzeit exportierbar – kein Lock-in' },
    ],
  },
  en: {
    label: 'Key figures',
    items: [
      { value: '31+', label: 'Mandatory battery passport data covered' },
      { value: '18.02.2027', label: 'The date the obligation applies' },
      { value: '3', label: 'Visibility levels: public, recyclers & repairers, authorities' },
      { value: '100 %', label: 'Of your data exportable at any time – no lock-in' },
    ],
  },
  fr: {
    label: 'Chiffres clés',
    items: [
      { value: '31+', label: 'Données obligatoires du passeport couvertes' },
      { value: '18.02.2027', label: 'Date d’entrée en vigueur de l’obligation' },
      { value: '3', label: 'Niveaux de visibilité : public, recycleurs & réparateurs, autorités' },
      { value: '100 %', label: 'De vos données exportables à tout moment – sans verrouillage' },
    ],
  },
};
