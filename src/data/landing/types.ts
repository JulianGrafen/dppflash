// Typisiertes Inhaltsmodell der Startseite (DE/EN). Komponenten enthalten keine Texte.

export type Locale = 'de' | 'en' | 'fr';

export interface Link {
  label: string;
  href: string;
}

/** Sektionskopf: optionales Kategorie-Label, einfarbige Headline, Einleitung, Verweis. */
export interface SectionIntro {
  label?: string;
  title: string;
  intro?: string;
  /** Optionaler Verweis auf eine vertiefende Unterseite. */
  more?: Link;
}

/** Status eines Pflichtfelds bzw. einer Lieferantenanfrage. */
export type FieldStatus = 'approved' | 'uploaded' | 'requested' | 'missing';

/** Status eines Dokuments im Eingang. */
export type DocumentStatus = 'extracted' | 'review' | 'requested';

export interface ConsoleField {
  label: string;
  value: string;
  status: FieldStatus;
}

export interface ConsoleDocument {
  name: string;
  kind: string;
  /** Anzahl zugeordneter Pflichtfelder. */
  fields: number;
  status: DocumentStatus;
}

export interface AuditEntry {
  time: string;
  text: string;
}

/** Piktogramm-Schlüssel einer Norm; 'eu' = monochromer Sternenkreis. */
export type StandardMark = 'eu' | 'dataModel' | 'qr' | 'privacy' | 'export';

/** Norm bzw. Standard: Code (Monospace), Kurzbeschreibung (Trust-Leiste), Erläuterung (Sektion). */
export interface StandardItem {
  /** Monochromes Piktogramm (keine Organisationslogos – DIN/ISO/GS1-Marken sind geschützt). */
  mark: StandardMark;
  code: string;
  short: string;
  text: string;
}

export interface RoadmapRow {
  group: string;
  scope?: string;
  legalBasis: string;
  status: string;
  availability: string;
  active?: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

/** Spalte einer Vergleichstabelle; `highlight` markiert das eigene Angebot. */
export interface ComparisonColumn {
  label: string;
  highlight?: boolean;
}

/** Zeile einer Vergleichstabelle: ein Wert je Spalte, in derselben Reihenfolge wie `columns`. */
export interface ComparisonRow {
  criterion: string;
  values: string[];
}

export interface ComparisonData {
  /** Zugängliche Tabellenbeschriftung (visuell verborgen). */
  caption: string;
  criterionLabel: string;
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
}

/** Nüchterner Ressourcen-Block (Arbeitshilfe) neben dem FAQ. */
export interface ResourceTeaser {
  label: string;
  title: string;
  text: string;
  cta: Link;
  secondary?: Link;
}

export interface LandingContent {
  locale: Locale;
  meta: { title: string; description: string };
  header: {
    homeLabel: string;
    navLabel: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };

  /* ---------- Hero: Norm, Versprechen, Systemansicht ---------- */
  hero: {
    normTag: string;
    title: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    /** Einzeilige Resultat-Leiste unter den CTAs. */
    results: string[];
    console: {
      ariaLabel: string;
      path: string;
      sampleBadge: string;
      inbox: {
        title: string;
        fieldsLabel: string;
        documents: ConsoleDocument[];
        statusLabels: Record<DocumentStatus, string>;
      };
      pass: {
        title: string;
        product: string;
        passId: string;
        state: string;
        completenessLabel: string;
        completed: number;
        total: number;
        fields: ConsoleField[];
        statusLabels: Record<FieldStatus, string>;
      };
      audit: { title: string; entries: AuditEntry[] };
      qr: { title: string; text: string };
    };
  };

  /* ---------- Trust-Leiste: Presse & Partner, Standards ---------- */
  trust: {
    pressTitle: string;
    partnersTitle: string;
    standardsTitle: string;
    externalHint: string;
  };

  /* ---------- Plattform: 3 Schritte + Lieferanten-Prozess ---------- */
  platform: SectionIntro & {
    /** Einzeilige Ergebnis-Zusammenfassung unter der Headline (genau drei Kennpunkte). */
    outcomes: [string, string, string];
    stepLabel: string;
    steps: { title: string; text: string }[];
    snippets: {
      mapping: { title: string; rows: { source: string; page: string; field: string }[] };
      review: {
        title: string;
        checks: { label: string; status: FieldStatus }[];
        statusLabels: Record<FieldStatus, string>;
        protocolTitle: string;
        protocol: AuditEntry[];
      };
      access: { title: string; columns: [string, string]; rows: [string, string][] };
    };
    supplier: {
      label: string;
      title: string;
      text: string;
      points: string[];
      flowTitle: string;
      flow: { status: FieldStatus; label: string; detail: string }[];
      note: { title: string; text: string };
    };
  };

  /* ---------- Einordnung: Vergleich mit Alternativen ---------- */
  comparison: SectionIntro & {
    table: ComparisonData;
    /** Abschlusszeile unter der Tabelle: Frage plus zwei Handlungsoptionen. */
    cta: { text: string; primary: Link; secondary: Link };
  };

  /* ---------- Standards & Datenhoheit ---------- */
  standards: SectionIntro & {
    items: StandardItem[];
    security: { label: string; title: string; text: string; points: string[]; cta: string; ctaSubject: string };
  };

  /* ---------- Regulatorik & Branchen ---------- */
  roadmap: SectionIntro & {
    stats: Stat[];
    caption: string;
    columns: { group: string; legalBasis: string; status: string; availability: string };
    rows: RoadmapRow[];
    note: string;
  };

  /* ---------- FAQ ---------- */
  faq: SectionIntro & {
    items: { question: string; answer: string }[];
    resource: ResourceTeaser;
  };

  /* ---------- Kontakt: einziger Kontaktpunkt der Seite ---------- */
  contact: SectionIntro & {
    fields: {
      name: string;
      email: string;
      emailPlaceholder: string;
      company: string;
      message: string;
      messagePlaceholder: string;
    };
    requiredHint: string;
    submit: string;
    subject: string;
    privacy: { before: string; link: string; after: string };
    direct: {
      title: string;
      text: string;
      emailLabel: string;
      phoneLabel: string;
      ndaTitle: string;
      ndaText: string;
    };
  };

  footer: {
    tagline: string;
    navLabel: string;
    columns: { title: string; links: Link[] }[];
    legal: { company: string; address: string; country: string };
    copyright: string;
  };
}
