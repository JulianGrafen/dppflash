// Preisdaten der Seite /pricing/ – einzige Quelle für Karten, Rechner und Vergleichstabelle.

export const ANNUAL_DISCOUNT = 0.2;

export interface Plan {
  id: 'micro' | 'starter' | 'growth' | 'scale';
  name: string;
  monthly: number;
  included: number;
  audience: string;
  /** Überschrift der Leistungsliste, z. B. "Alles aus Micro, plus". */
  basis?: string;
  features: string[];
  recommended?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: 'micro',
    name: 'Micro',
    monthly: 79,
    included: 10,
    audience: 'Erste Produkte, einzelne Linien, überschaubarer Compliance-Umfang.',
    features: [
      'Vollständige Pass-Erstellung',
      'QR · GS1 Digital Link',
      'Öffentlicher Resolver · Zugriffsstufen',
      'Lieferantenportal inklusive',
      'Evidence Vault · EU-Hosting',
      'E-Mail-Support',
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    monthly: 159,
    included: 50,
    audience: 'Kleine Importeure und Marken mit überschaubarem Katalog.',
    basis: 'Alles aus Micro, plus',
    features: [
      'KI-Dokumentenextraktion',
      'CSV / XLSX Bulk-Import',
      'Auto-Chase-Sequenzen für Lieferanten',
      'Versionierung & Audit-Trail',
      'Compliance Shield (Basis)',
      'EU-Registry-Einreichung',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    monthly: 399,
    included: 250,
    audience: 'Wachsende Importeure und Multi-Produkt-Marken.',
    basis: 'Alles aus Starter, plus',
    features: [
      'Alle Branchenprofile',
      'REST API + Webhooks',
      'Reviewer- & Freigabe-Workflow',
      'Compliance Shield (vollständig)',
      'Team-Rollen',
      'Priority E-Mail + Chat',
    ],
    recommended: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    monthly: 719,
    included: 1000,
    audience: 'Große Importeure und Distributoren mit breitem Sortiment.',
    basis: 'Alles aus Growth, plus',
    features: [
      'Erweitertes Lieferanten-Risiko-Scoring',
      'Verifizierte Lieferantenprofile',
      'Bulk-Export CSV + JSON-LD + AAS',
      'SSO (Google, Azure, OIDC)',
      'Priority-Support & Onboarding',
    ],
  },
];

export const ENTERPRISE = {
  name: 'Enterprise',
  text: 'Unbegrenzte Pässe, individuelles SLA, mehrere Gesellschaften und Regionen, White-Label, Backup-Custody und individuelle Integrationen.',
};

export const PRICE_NOTE =
  'Preise in EUR zzgl. MwSt. · 21 Tage Pilot kostenlos · keine Setup-Gebühren · jährliche Abrechnung spart 20 %';

export const priceFor = (monthly: number, annual: boolean) =>
  annual ? Math.round(monthly * (1 - ANNUAL_DISCOUNT)) : monthly;

export const formatInt = (value: number) => value.toLocaleString('de-DE');

type Cell = string | boolean;

export interface ComparisonGroup {
  title: string;
  rows: { feature: string; values: [Cell, Cell, Cell, Cell, Cell] }[];
}

export const COMPARISON_PLANS = ['Micro', 'Starter', 'Growth', 'Scale', 'Enterprise'] as const;

export const COMPARISON: ComparisonGroup[] = [
  {
    title: 'Pässe',
    rows: [
      { feature: 'Pässe inklusive (pauschal)', values: ['10', '50', '250', '1.000', 'Unbegrenzt'] },
      { feature: 'Branchenprofile', values: ['1', '3', 'Alle', 'Alle', 'Alle + individuell'] },
      { feature: 'GS1 Digital Link QR', values: [true, true, true, true, true] },
    ],
  },
  {
    title: 'KI & Automatisierung',
    rows: [
      { feature: 'KI-Dokumentenextraktion', values: [false, true, true, true, true] },
      { feature: 'REST API + Webhooks', values: [false, false, true, true, true] },
    ],
  },
  {
    title: 'Lieferanten',
    rows: [
      { feature: 'Lieferantenportal', values: [true, true, true, true, true] },
      { feature: 'Auto-Chase-Sequenzen', values: [false, true, true, true, true] },
    ],
  },
  {
    title: 'Support & SLA',
    rows: [
      { feature: 'Support', values: ['E-Mail', 'E-Mail', 'E-Mail + Chat', 'Priority', 'Dedizierter CSM'] },
      { feature: 'Uptime-SLA', values: [false, false, '99,5 %', '99,9 %', '99,95 %'] },
      { feature: 'SSO', values: [false, false, false, true, true] },
    ],
  },
];

export const PRICING_FAQ = [
  {
    question: 'Gibt es eine kostenlose Pilotphase?',
    answer:
      'Ja. 21 Tage, bis zu 3 echte Pässe, voller Growth-Funktionsumfang auf Ihren eigenen Daten – ohne Kreditkarte.',
  },
  {
    question: 'Fallen Gebühren pro Pass oder Setup-Kosten an?',
    answer:
      'Nein. Der Monatspreis deckt das volle Kontingent Ihres Plans ab. Auf der Plattform fällt keine Setup-Gebühr an.',
  },
  {
    question: 'Kann ich zwischen den Stufen wechseln?',
    answer:
      'Ja. Upgrade oder Downgrade sind zum nächsten Abrechnungszyklus möglich; Daten und Versionen bleiben erhalten.',
  },
  {
    question: 'Was gilt für mehr als 1.000 Pässe oder besondere Anforderungen?',
    answer:
      'Dafür ist der Enterprise-Plan gedacht: unbegrenzte Pässe, individuelles SLA und Integrationen. Wir erstellen ein Angebot nach einem kurzen Gespräch – auf Wunsch unter NDA.',
  },
];
