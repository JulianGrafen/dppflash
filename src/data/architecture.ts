// Typografisches Architektur-Diagramm (Standards & Sicherheit): Eingang → Plattform → Ausgabe.
import type { Locale } from './landing/types';
import { ROUTES } from './site';

export interface ArchitectureStage {
  id: 'input' | 'platform' | 'output';
  /** Stufenbezeichnung, z. B. „Eingang“. */
  label: string;
  /** Kurzer Titel der Stufe. */
  title: string;
  items: string[];
}

export interface ArchitectureFlowContent {
  label: string;
  title: string;
  /** Zugängliche Beschreibung des gesamten Diagramms. */
  description: string;
  stages: [ArchitectureStage, ArchitectureStage, ArchitectureStage];
  cta: { label: string; href: string };
}

export const ARCHITECTURE_FLOW: Record<Locale, ArchitectureFlowContent> = {
  de: {
    label: 'Architektur',
    title: 'Datenfluss vom Dokument zum veröffentlichten Pass',
    description:
      'Bestehende PDFs, Prüfberichte und Zulieferer-Uploads gehen in die DPP-Flash-Plattform ein. Dort werden sie extrahiert, mit Quellennachweis versehen, freigegeben und über Rollenrechte geschützt. Ausgegeben werden ein druckfertiger QR-Code und ein offener JSON-LD- bzw. CSV-Export.',
    stages: [
      { id: 'input', label: 'Eingang', title: 'Ihre Unterlagen', items: ['Bestehende PDFs & Prüfberichte', 'Zulieferer-Upload-Link'] },
      {
        id: 'platform',
        label: 'Verarbeitung',
        title: 'DPP-Flash Plattform',
        items: ['Extraktion', 'Quellennachweis (PDF-Seite)', 'Freigabe-Log', 'AVV / Rollenrechte'],
      },
      { id: 'output', label: 'Ausgabe', title: 'Veröffentlichung', items: ['Druckfertiger QR-Code', 'JSON-LD / CSV Export'] },
    ],
    cta: { label: 'Trust- & Security-Center öffnen', href: ROUTES.security },
  },
  en: {
    label: 'Architecture',
    title: 'Data flow from document to published passport',
    description:
      'Existing PDFs, test reports and supplier uploads enter the DPP-Flash platform. There they are extracted, linked to their source, approved and protected by role-based access. The output is a print-ready QR code and an open JSON-LD or CSV export.',
    stages: [
      { id: 'input', label: 'Input', title: 'Your documents', items: ['Existing PDFs & test reports', 'Supplier upload link'] },
      {
        id: 'platform',
        label: 'Processing',
        title: 'DPP-Flash platform',
        items: ['Extraction', 'Source evidence (PDF page)', 'Approval log', 'DPA / role-based access'],
      },
      { id: 'output', label: 'Output', title: 'Publication', items: ['Print-ready QR code', 'JSON-LD / CSV export'] },
    ],
    cta: { label: 'Open Trust & Security Center', href: ROUTES.security },
  },
};
