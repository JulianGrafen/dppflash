// Site-weite Konstanten: Kontakt, Routen, externe Belege, Sprungmarken, Formular.
// Inhaltlich (nicht gestalterisch) – daher unter src/data.

/** Deutsche Geschäftsnummer, getrennt nach Bestandteilen – Anzeige und tel:-Link werden daraus abgeleitet. */
export interface BusinessPhone {
  /** Ortsvorwahl ohne führende 0, z. B. '2441' für Kall. */
  areaCode: string;
  /** Rufnummer (ggf. mit Durchwahl), Ziffern optional mit Leerzeichen gruppiert, z. B. '123 45-0'. */
  subscriber: string;
}

interface ContactConfig {
  email: string;
  /**
   * Geschäftsnummer (Vorwahl + Rufnummer). `null` blendet die Telefonzeile aus.
   */
  phone: BusinessPhone | null;
}

export const CONTACT_CONFIG: ContactConfig = {
  email: 'kontakt@dppflash.de',
  phone: { areaCode: '15679', subscriber: '762646' },
};

/** DIN 5008 international: „+49 2441 123 45-0“. */
export const formatPhoneDisplay = ({ areaCode, subscriber }: BusinessPhone) => `+49 ${areaCode} ${subscriber}`;

/** RFC 3966: „tel:+492441123450“. */
export const formatPhoneHref = ({ areaCode, subscriber }: BusinessPhone) =>
  `tel:+49${areaCode}${subscriber.replace(/\D/g, '')}`;

/**
 * Seiten, die erst mit belastbarem Inhalt verlinkt werden. Die Routen bleiben erreichbar,
 * erscheinen aber nicht in Navigation und Footer, solange das Flag `false` ist.
 */
export const SITE_FLAGS = {
  showCareers: true,
  showInvestors: true,
  showPartnerProgram: true,
} as const;

export const SITE_URL = 'https://dppflash.de';

export const ROUTES = {
  home: { de: '/', en: '/en/', fr: '/fr/' },
  samplePass: '/p/voltstride-720/',
  pricing: '/pricing/',
  blog: '/blog/',
  ingestion: '/plattform/ingestion/',
  interactiveDemo: '/demo/',
  readinessCheck: '/readiness-check/',
  about: '/ueber-uns/',
  careers: '/karriere/',
  investors: '/investoren/',
  /** Partner-/Affiliate-Programm (statische Seite aus dem Repo-Root). */
  partnerProgram: '/partner/',
  ratgeber: '/blog/ratgeber/',
  /** Trust- & Security-Center (Grundgerüst: Hosting, Unterauftragsverarbeiter, AVV, NDA). */
  security: '/security/',
  /** Kundenzugang der Plattform (Platzhalter-Route, Anmeldung folgt mit dem Kundenbereich). */
  login: '/login/',
  imprint: '/impressum/',
  privacy: '/datenschutz/',
  terms: '/agb/',
} as const;

/** Externe, belegbare Presse- und Partner-Links (für DE und EN identisch). */
export const EXTERNAL = {
  wdrArticle:
    'https://www1.wdr.de/nrw/rheinland/rhein-erft-kreis/bergheim-digitale-produktpaesse-schueler-gruendet-ki-unternehmen-100.html',
  wdrLokalzeit:
    'https://www.ardmediathek.de/video/lokalzeit-aus-koeln/wdr-lokalzeit-aus-koeln-oder-06-11-2026/wdr-koeln/Y3JpZDovL3dkci5kZS9CZWl0cmFnLXNvcGhvcmEtMzM0MmQ0N2YtYWU2Ni00YzZiLWJjMmYtNDllZGQ3ZDkwMjgw',
  laraJohanna: 'https://laraundjohanna.de/',
  kutting: 'https://kutting.work/',
  einslive: 'https://www1.wdr.de/radio/1live/index.html',
  /** Link aus der alten Website-Version (Lokalteil Bergheim). */
  kstaArticle: 'https://www.ksta.de/region/rhein-erft/bergheim/',
} as const;

/** Sprungmarken der Sektionen – gemeinsam genutzt von Header, Sektionen und Footer. */
export const ANCHORS = {
  platform: 'plattform',
  roles: 'rollen',
  supplier: 'lieferanten',
  standards: 'standards',
  architecture: 'architektur',
  industries: 'branchen',
  faq: 'faq',
  contact: 'kontakt',
} as const;

type AnchorId = (typeof ANCHORS)[keyof typeof ANCHORS];

export const anchor = (id: AnchorId) => `#${id}`;

/** Sprungmarke auf der Startseite – funktioniert auch von Unterseiten aus. */
export const homeAnchor = (id: AnchorId, locale: keyof typeof ROUTES.home = 'de') => `${ROUTES.home[locale]}#${id}`;

export const FORM = {
  action: `https://formsubmit.co/${CONTACT_CONFIG.email}`,
  redirect: (locale: keyof typeof ROUTES.home) => `${SITE_URL}${ROUTES.home[locale]}?sent=1${anchor(ANCHORS.contact)}`,
} as const;
