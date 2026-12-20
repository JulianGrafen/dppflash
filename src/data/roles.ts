// Rollen-Tabs im Plattform-Bereich: je Entscheider genau drei konkrete Ergebnisse.
// Keine geschätzten Zeit- oder Kostenersparnisse in Zahlen – nur, was die Plattform tatsächlich leistet.
import type { Locale } from './landing/types';

export interface RoleTab {
  /** Stabiler Schlüssel für Tab- und Panel-IDs. */
  id: 'procurement' | 'quality' | 'management';
  label: string;
  /** Genau drei Punkte. */
  points: [string, string, string];
}

export interface RoleTabsContent {
  label: string;
  title: string;
  tabs: RoleTab[];
}

export const ROLE_TABS: Record<Locale, RoleTabsContent> = {
  de: {
    label: 'Nutzen je Rolle',
    title: 'Was die Plattform für Ihre Entscheider erledigt.',
    tabs: [
      {
        id: 'procurement',
        label: 'Einkauf',
        points: [
          'Keine manuelle Dateneingabe: Datenblätter und Zertifikate hochladen, strukturierte Pflichtfelder sofort prüfen.',
          'Gezieltes Nachfordern: Nur tatsächlich fehlende Werte per Link beim Zulieferer anfragen – ohne Konto, ohne E-Mail-Ketten.',
          'Jederzeit auskunftsfähig: Jeder Wert bleibt mit Original-PDF und Seitenzahl verknüpft – kein Suchen im Postfach bei Kunden- oder Behördenfragen.',
        ],
      },
      {
        id: 'quality',
        label: 'Qualitätsmanagement & Compliance',
        points: [
          'Jeder Wert mit Quelldokument und PDF-Seite belegt – Anfragen der Marktaufsicht ohne Nachrecherche beantworten.',
          'Freigabe-Log mit Person und Zeitpunkt für jede Entscheidung, revisionssicher nachvollziehbar.',
          'Offene Pflichtfelder bleiben markiert statt geschätzt – kein ungeprüfter Wert im veröffentlichten Pass.',
        ],
      },
      {
        id: 'management',
        label: 'Geschäftsführung',
        points: [
          'Fertigstellungsgrad je Produkt gegen den Stichtag 18.02.2027 sichtbar – Risiko früh erkennen statt kurz vor Frist.',
          'Start ohne ERP- oder Schnittstellenprojekt: Ihr Team arbeitet mit den Dokumenten, die bereits vorliegen.',
          'Kein Lock-in: vollständiger Export in JSON-LD / CSV, AVV nach Art. 28 DSGVO als Standard.',
        ],
      },
    ],
  },
  en: {
    label: 'Value by role',
    title: 'What the platform handles for your decision-makers.',
    tabs: [
      {
        id: 'procurement',
        label: 'Procurement',
        points: [
          'No manual data entry: upload data sheets and certificates, review the structured mandatory fields right away.',
          'Targeted requests: ask suppliers only for the values that are actually missing, via link – no account, no email chains.',
          'Always ready to answer: every value stays linked to its original PDF and page number – no inbox searches when customers or authorities ask.',
        ],
      },
      {
        id: 'quality',
        label: 'Quality management & compliance',
        points: [
          'Every value backed by source document and PDF page – answer market surveillance requests without re-research.',
          'Approval log with person and timestamp for every decision, fully traceable.',
          'Open mandatory fields stay flagged instead of estimated – no unverified value in the published passport.',
        ],
      },
      {
        id: 'management',
        label: 'Management',
        points: [
          'Completion per product tracked against the 18 Feb 2027 deadline – spot risk early, not just before the deadline.',
          'Start without an ERP or interface project: your team works with the documents you already have.',
          'No lock-in: full export as JSON-LD / CSV, GDPR Art. 28 DPA as standard.',
        ],
      },
    ],
  },
};
