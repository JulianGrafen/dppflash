// Problem-Sektion („Ausgangslage“) zwischen Kennzahlen-Leiste und Plattform.
// Nüchtern aus Sicht des Einkaufs: keine Bußgeld-Prozente, keine Angstszenarien – nur belegbare Folgen.
import type { Locale } from './landing/types';

export interface ProblemCard {
  /** Kategorie-Label über dem Titel, z. B. „Alltag im Einkauf“. */
  category: string;
  title: string;
  text: string;
}

export interface ProblemSectionContent {
  label: string;
  title: string;
  intro: string;
  /** Genau drei Karten im 3-Spalten-Raster. */
  cards: [ProblemCard, ProblemCard, ProblemCard];
  /** Überleitung zur Lösung unter den Karten. */
  transition: string;
}

export const PROBLEM_CARDS: Record<Locale, ProblemSectionContent['cards']> = {
  de: [
    {
      category: 'Risiko im Vertrieb & Handel',
      title: 'Marktzugang & Abnahme gefährdet',
      text: 'Fehlt der prüffähige QR-Code-Pass ab dem Stichtag, drohen Lieferstopps durch Geschäftskunden, Auslistungen auf Handelsplattformen und Maßnahmen der Marktüberwachung.',
    },
    {
      category: 'Alltag im Einkauf',
      title: 'Verstreute PDFs statt sauberer Stammdaten',
      text: 'Pflichtangaben zu Kapazität, Chemie, CO₂-Fußabdruck und Prüfberichten stecken in Datenblättern, Sicherheitsdatenblättern und Lieferanten-E-Mails – manuelles Abtippen bindet Wochen.',
    },
    {
      category: 'Bruchstelle Zulieferer',
      title: 'E-Mail-Pingpong bei fehlenden Nachweisen',
      text: 'Fehlende Werte bei Vorlieferanten nachzufordern, nachzuverfolgen und prüfsicher dem richtigen Artikel zuzuordnen, sprengt Excel-Listen und unstrukturierte Ordner sofort.',
    },
  ],
  en: [
    {
      category: 'Sales & distribution risk',
      title: 'Market access & orders at risk',
      text: 'Without an auditable QR-code passport from the deadline onwards, business customers may stop orders, marketplaces may delist products and market surveillance may take action.',
    },
    {
      category: 'Day-to-day procurement',
      title: 'Scattered PDFs instead of clean master data',
      text: 'Mandatory data on capacity, chemistry, carbon footprint and test reports sits in data sheets, safety data sheets and supplier emails – typing it in by hand ties up weeks.',
    },
    {
      category: 'Supplier gap',
      title: 'Email ping-pong over missing evidence',
      text: 'Requesting missing values from upstream suppliers, chasing them and assigning them to the right item in an auditable way quickly overwhelms spreadsheets and unstructured folders.',
    },
  ],
};

export const PROBLEM_SECTION: Record<Locale, ProblemSectionContent> = {
  de: {
    label: 'Ausgangslage',
    title: 'Ohne Batteriepass kein Marktzugang – und die Daten liegen selten im ERP.',
    // Geltungsbereich nach Art. 77 EU 2023/1542: LMT-, EV- und Industriebatterien über 2 kWh (nicht alle Batterien).
    intro:
      'Ab dem 18. Februar 2027 wird der digitale Produktpass für neu in Verkehr gebrachte LMT-, EV- und Industriebatterien über 2 kWh Pflicht. In der Praxis scheitert die Umsetzung selten am Willen, sondern am Dokumenten- und Lieferantenalltag.',
    cards: PROBLEM_CARDS.de,
    transition: 'Genau diese Lücke schließt DPP-Flash – ohne dass Sie erst ein ERP-Projekt starten müssen.',
  },
  en: {
    label: 'The situation',
    title: 'No battery passport, no market access – and the data is rarely in the ERP.',
    intro:
      'From 18 February 2027, the digital product passport becomes mandatory for newly placed LMT, EV and industrial batteries over 2 kWh. In practice, implementation rarely fails for lack of will – it fails in day-to-day document and supplier work.',
    cards: PROBLEM_CARDS.en,
    transition: 'This is exactly the gap DPP-Flash closes – without having to start an ERP project first.',
  },
};
