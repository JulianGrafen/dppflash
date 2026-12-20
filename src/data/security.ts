// Trust- & Security-Center (/security/) – Grundgerüst.
// Regel: Nur aufnehmen, was vertraglich oder in der Datenschutzerklärung belegt ist.
// Einträge mit status 'onRequest' sind bewusst offen, bis die Vertragsunterlagen final sind.
// TODO: Plattform-Hosting und Unterauftragsverarbeiter eintragen, sobald die AVV-Anlage freigegeben ist.
import { CONTACT_CONFIG, ROUTES } from './site';

export type SecurityStatus = 'documented' | 'onRequest';

export interface SecurityFact {
  topic: string;
  value: string;
  status: SecurityStatus;
}

export interface Subprocessor {
  name: string;
  purpose: string;
}

export interface SecurityCenterContent {
  meta: { title: string; description: string };
  hero: { label: string; title: string; intro: string };
  statusLabels: Record<SecurityStatus, string>;
  hosting: { id: string; label: string; title: string; intro: string; facts: SecurityFact[] };
  subprocessors: {
    id: string;
    label: string;
    title: string;
    intro: string;
    platform: { title: string; text: string };
    website: { title: string; text: string; items: Subprocessor[]; source: { label: string; href: string } };
  };
  avv: { id: string; label: string; title: string; intro: string; clauses: string[]; cta: { label: string; href: string } };
  nda: { id: string; label: string; title: string; text: string; cta: { label: string; href: string } };
}

const mailto = (subject: string) => `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}`;

export const SECURITY_CENTER: SecurityCenterContent = {
  meta: {
    title: 'Trust- & Security-Center',
    description:
      'Hosting, Unterauftragsverarbeiter, Auftragsverarbeitungsvertrag nach Art. 28 DSGVO und NDA – alle Sicherheits- und Vertragsinformationen zu DPP-Flash an einer Stelle.',
  },
  hero: {
    label: 'Trust- & Security-Center',
    title: 'Sicherheit und Verträge, nachvollziehbar dokumentiert.',
    intro:
      'Was IT, Datenschutz und Einkauf vor einer Beauftragung prüfen: Speicherorte, Unterauftragsverarbeiter, Auftragsverarbeitung und Vertraulichkeit. Angaben, die erst mit den Vertragsunterlagen verbindlich werden, sind als solche gekennzeichnet.',
  },
  statusLabels: { documented: 'Dokumentiert', onRequest: 'Mit Vertragsunterlagen' },
  hosting: {
    id: 'hosting',
    label: 'Hosting & Daten',
    title: 'Speicherorte und Datenhoheit',
    intro: 'Ein Batteriepass muss über die Lebensdauer der Batterie verfügbar bleiben. Deshalb regeln wir Verfügbarkeit und Datenübergabe vertraglich.',
    facts: [
      { topic: 'Speicherorte der Plattformdaten', value: 'Werden in der AVV-Anlage verbindlich offengelegt', status: 'onRequest' },
      { topic: 'Datenexport', value: 'Vollständig in offenen Formaten (JSON-LD / CSV), jederzeit', status: 'documented' },
      { topic: 'Datenformate', value: 'Keine proprietären Formate', status: 'documented' },
      { topic: 'Anbieterwechsel', value: 'Datenübergabe vertraglich geregelt', status: 'onRequest' },
    ],
  },
  subprocessors: {
    id: 'unterauftragsverarbeiter',
    label: 'Unterauftragsverarbeiter',
    title: 'Wer Daten in unserem Auftrag verarbeitet',
    intro: 'Wir trennen die Plattform (Ihre Batteriepass-Daten) von dieser Website (Besucher- und Anfragedaten).',
    platform: {
      title: 'Plattform',
      text: 'Die vollständige Liste mit Zweck und Speicherort ist Anlage des Auftragsverarbeitungsvertrags. Sie erhalten sie vor Vertragsschluss.',
    },
    website: {
      title: 'Website dppflash.de',
      text: 'Laut Datenschutzerklärung eingesetzte Dienste:',
      items: [
        { name: 'Vercel', purpose: 'Hosting und technische Infrastruktur' },
        { name: 'FormSubmit', purpose: 'Technische Übermittlung von Kontaktformularen' },
        { name: 'Microsoft Azure', purpose: 'KI-Infrastruktur des FAQ-Assistenten' },
        { name: 'Google Analytics & Search Console', purpose: 'Reichweitenanalyse und Suchdarstellung' },
      ],
      source: { label: 'Zur Datenschutzerklärung', href: ROUTES.privacy },
    },
  },
  avv: {
    id: 'avv',
    label: 'AVV-Vorschau',
    title: 'Auftragsverarbeitung nach Art. 28 DSGVO',
    intro: 'Der AVV ist Standard für jede Beauftragung. Er regelt die nach Art. 28 Abs. 3 DSGVO vorgeschriebenen Punkte:',
    clauses: [
      'Gegenstand, Dauer, Art und Zweck der Verarbeitung',
      'Art der personenbezogenen Daten und Kategorien betroffener Personen',
      'Verarbeitung nur auf dokumentierte Weisung',
      'Vertraulichkeitsverpflichtung der eingesetzten Personen',
      'Technische und organisatorische Maßnahmen nach Art. 32 DSGVO',
      'Einsatz und Offenlegung von Unterauftragsverarbeitern',
      'Unterstützung bei Betroffenenrechten und Meldepflichten',
      'Löschung oder Rückgabe aller Daten nach Vertragsende',
      'Nachweise und Kontrollrechte des Auftraggebers',
    ],
    cta: { label: 'AVV-Vorlage anfordern', href: mailto('Anfrage: AVV-Vorlage DPP-Flash') },
  },
  nda: {
    id: 'nda',
    label: 'Vertraulichkeit',
    title: 'NDA vor dem ersten Austausch von Unterlagen',
    text: 'Auf Wunsch unterzeichnen wir eine individuelle Vertraulichkeitsvereinbarung, bevor Sie Datenblätter oder Prüfberichte teilen. Ein technisches Sicherheits- und Architekturprofil senden wir auf Anfrage.',
    cta: { label: 'NDA & Sicherheitsprofil anfragen', href: mailto('Anfrage: NDA und Sicherheitsprofil') },
  },
};
