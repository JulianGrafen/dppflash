import { ANCHORS, CONTACT_CONFIG, EXTERNAL, ROUTES, SITE_FLAGS, homeAnchor } from '@/data/site';
import type { LandingContent } from './types';

export const de: LandingContent = {
  locale: 'de',
  meta: {
    title: 'DPP-Flash – Digitaler Batteriepass für den Mittelstand',
    description:
      'Digitale Batteriepässe nach Verordnung (EU) 2023/1542 für Hersteller und Importeure von LMT-, EV- und Industriebatterien – strukturiert aus Ihren bestehenden Dokumenten.',
  },
  header: {
    homeLabel: 'DPP-Flash – zur Startseite',
    navLabel: 'Hauptnavigation',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    languageLabel: 'Sprache wählen',
  },

  hero: {
    normTag: 'Verordnung (EU) 2023/1542 · Stichtag 18.02.2027',
    title: 'Digitale Batteriepässe für den Mittelstand.',
    subline:
      'Vom PDF-Ordner zum druckfertigen QR-Code für LMT-, EV- und Industriebatterien über 2 kWh – ohne ERP-Projekt, mit Quellennachweis bis zur Dokumentenseite.',
    primaryCta: 'Demo anfragen',
    secondaryCta: 'Live-Musterpass öffnen',
    results: [
      'Ohne ERP-Integration startklar',
      'Jeder Wert bis zur PDF-Seite belegt',
      'Druckfertiger QR-Code & offener Export',
    ],
    console: {
      ariaLabel:
        'Beispiel-Batteriepass mit Pflichtfeldern, Freigabestatus und QR-Code',
      path: 'Batteriepässe / VoltStride 720',
      sampleBadge: 'Beispieldaten',
      inbox: {
        title: 'Dokumenteneingang',
        fieldsLabel: 'Felder',
        documents: [
          { name: 'Datenblatt.pdf', kind: 'Technisches Datenblatt', fields: 14, status: 'extracted' },
          { name: 'Prüfbericht.pdf', kind: 'UN 38.3 Prüfbericht', fields: 9, status: 'extracted' },
          { name: 'Sicherheitsdatenblatt.pdf', kind: 'SDB', fields: 4, status: 'review' },
          { name: 'Lieferantennachweis.pdf', kind: 'CO₂-Nachweis Zellhersteller', fields: 0, status: 'requested' },
        ],
        statusLabels: { extracted: 'Extrahiert', review: 'In Prüfung', requested: 'Angefordert' },
      },
      pass: {
        title: 'Batteriepass',
        product: 'VoltStride 720 · LMT-Batterie',
        passId: 'DPP-DE-2027-48201',
        state: 'In Prüfung',
        completenessLabel: 'Pflichtfelder',
        completed: 27,
        total: 31,
        fields: [
          { label: 'Batteriekategorie', value: 'LMT-Batterie', status: 'approved' },
          { label: 'Batteriechemie', value: 'Li-Ion LFP', status: 'approved' },
          { label: 'Nennkapazität', value: '15 Ah', status: 'approved' },
          { label: 'CO₂-Fußabdruck', value: 'Nachweis angefordert', status: 'requested' },
          { label: 'Rezyklatanteil Kobalt', value: 'Nicht hinterlegt', status: 'missing' },
        ],
        statusLabels: { approved: 'Freigegeben', uploaded: 'Hochgeladen', requested: 'Angefordert', missing: 'Offen' },
      },
      audit: {
        title: 'Audit-Log',
        entries: [
          { time: '14:32:08', text: 'Nennkapazität freigegeben · M. Krämer' },
          { time: '14:29:51', text: 'CO₂-Nachweis beim Zulieferer angefordert' },
          { time: '14:12:03', text: '27 Felder aus 3 Dokumenten extrahiert' },
        ],
      },
      qr: { title: 'QR-Code', text: 'Öffentlich · Berechtigte · Behörden' },
    },
  },

  trust: {
    pressTitle: 'Presse',
    partnersTitle: 'Partner',
    standardsTitle: 'Regulatorische und technische Grundlagen',
    externalHint: '(öffnet in neuem Tab)',
  },

  platform: {
    label: 'Plattform',
    title: 'Vom Dokumentenordner zum veröffentlichten Batteriepass.',
    intro:
      'Drei Arbeitsschritte mit klar getrennter Verantwortung: Die Software strukturiert die Daten, Ihr Team prüft und gibt frei.',
    more: { label: 'Mehr zur KI-Ingestion', href: ROUTES.ingestion },
    outcomes: [
      'Bestehende PDFs direkt nutzbar',
      'Offene Pflichtfelder automatisch markiert',
      'Freigabe & QR-Code in Tagen statt Monaten',
    ],
    stepLabel: 'Schritt',
    steps: [
      {
        title: 'Dokumente bündeln und zuordnen',
        text: 'Unterlagen hochladen, wie sie sind. Jeder Wert bleibt mit Quelle und Seite verknüpft.',
      },
      {
        title: 'Pflichtfelder prüfen und freigeben',
        text: 'Lücken werden markiert. Ihr Team gibt frei, jede Entscheidung wird protokolliert.',
      },
      {
        title: 'Rollenbasiert bereitstellen',
        text: 'Abruf per QR-Code, Inhalte je Zielgruppe. Export jederzeit möglich.',
      },
    ],
    snippets: {
      mapping: {
        title: 'Quellen-Mapping',
        rows: [
          { source: 'Datenblatt.pdf', page: 'S. 3', field: 'Nennkapazität' },
          { source: 'Datenblatt.pdf', page: 'S. 4', field: 'Batteriechemie' },
          { source: 'Prüfbericht.pdf', page: 'S. 12', field: 'Temperaturbereich' },
          { source: 'SDB.pdf', page: 'Abschn. 3', field: 'Gefährliche Stoffe' },
        ],
      },
      review: {
        title: 'Pflichtfeld-Prüfung',
        checks: [
          { label: 'Nennkapazität', status: 'approved' },
          { label: 'Erwartete Lebensdauer', status: 'approved' },
          { label: 'CO₂-Fußabdruck', status: 'requested' },
        ],
        statusLabels: { approved: 'Freigegeben', uploaded: 'Hochgeladen', requested: 'Angefordert', missing: 'Offen' },
        protocolTitle: 'Freigabe-Protokoll',
        protocol: [
          { time: '14:32', text: 'M. Krämer · Nennkapazität' },
          { time: '14:30', text: 'M. Krämer · Lebensdauer' },
        ],
      },
      access: {
        title: 'Zugriffsstufen',
        columns: ['Rolle', 'Sichtbare Daten'],
        rows: [
          ['Öffentlichkeit', 'Kategorie, Chemie, Kapazität, CO₂'],
          ['Berechtigtes Interesse', '+ Demontage, Sicherheit'],
          ['Behörden', '+ Prüfberichte, Konformität'],
        ],
      },
    },
    supplier: {
      label: 'Lieferanten-Portal',
      title: 'Fehlende Daten direkt beim Zulieferer anfordern.',
      text: 'Zulieferer erhalten einen geschützten Upload-Link, ohne eigenes Konto.',
      points: [
        'Anfrage bezogen auf konkrete Pflichtfelder',
        'Upload von Nachweisen über einen geschützten Link',
        'Prüfung eingehender Daten durch Ihr Team vor der Übernahme',
      ],
      flowTitle: 'Status je Anfrage',
      flow: [
        { status: 'requested', label: 'Angefordert', detail: 'Anfrage an Zulieferer mit Feldbezug' },
        { status: 'uploaded', label: 'Hochgeladen', detail: 'Nachweis über geschützten Link' },
        { status: 'approved', label: 'Intern freigegeben', detail: 'Prüfung durch Ihr Team' },
      ],
      note: {
        title: 'Keine erfundenen Werte',
        text: 'Offene Felder bleiben offen, bis ein Nachweis vorliegt.',
      },
    },
  },

  comparison: {
    label: 'Einordnung',
    title: 'Gebaut für den Mittelstand – nicht für monatelange Konzern-IT-Projekte.',
    intro:
      'Die meisten Unternehmen stehen vor derselben Wahl: fehleranfällige Tabellenpflege, überdimensionierte Konzern-Suiten – oder ein System, das ab Tag 1 mit vorhandenen Dokumenten arbeitet.',
    table: {
      caption: 'Vergleich von DPP-Flash mit manueller Pflege und Konzern-Compliance-Suiten',
      criterionLabel: 'Kriterium',
      columns: [
        { label: 'Excel & manuelle Pflege' },
        { label: 'Konzern-Compliance-Suiten' },
        { label: 'DPP-Flash', highlight: true },
      ],
      rows: [
        {
          criterion: 'Zeit bis zum ersten Pass',
          values: ['Schnell erstellt, aber fehleranfällig', '3–9 Monate Implementierung', 'In wenigen Tagen produktiv'],
        },
        {
          criterion: 'Interner Aufwand',
          values: ['Hohe manuelle Pflege pro Artikel', 'Eigenes IT- & ESG-Projektteam nötig', 'Vom bestehenden Einkauf/QM bedienbar'],
        },
        {
          criterion: 'Start & IT-Aufwand',
          values: ['Sofort, aber nicht skalierbar', 'Monate (ERP- & Schnittstellenprojekt)', 'Direktstart aus bestehenden PDFs'],
        },
        {
          criterion: 'Datenbeschaffung',
          values: ['E-Mail-Pingpong mit Zulieferern', 'Komplexes Lieferanten-Onboarding', 'Einzel-Upload-Link ohne Konto'],
        },
        {
          criterion: 'Prüfbarkeit (Audit)',
          values: ['Kaum nachvollziehbar', 'Hoch, aber pflegeintensiv', 'Jeder Wert mit PDF-Seite & Freigabe-Log'],
        },
        {
          criterion: 'Datenhoheit',
          values: ['Manuell', 'Häufig proprietäre Strukturen', 'Offener Export (JSON-LD / CSV), kein Lock-in'],
        },
        {
          criterion: 'Zielgruppe',
          values: ['Übergangslösung', 'Konzerne mit eigener ESG-Abteilung', 'Hersteller & Importeure im Mittelstand'],
        },
      ],
    },
    cta: {
      text: 'Sie möchten sehen, wie das mit Ihren eigenen Datenblättern aussieht?',
      primary: { label: 'Demo mit eigenem Datenblatt anfragen', href: homeAnchor(ANCHORS.contact) },
      secondary: { label: 'Live-Musterpass öffnen', href: ROUTES.samplePass },
    },
  },

  standards: {
    label: 'Standards & Datenhoheit',
    title: 'Offene Standards, klare Verträge, Ihre Daten.',
    intro: 'Alles, was IT, Datenschutz und Einkauf prüfen müssen – an einer Stelle zusammengefasst.',
    items: [
      {
        mark: 'eu',
        code: 'EU 2023/1542',
        short: 'Batterieverordnung · Anhang XIII',
        text: 'Datenfelder und Zugriffsstufen nach Art. 77 und Anhang XIII der EU-Batterieverordnung.',
      },
      {
        mark: 'dataModel',
        code: 'DIN DKE SPEC 99100',
        short: 'Datenmodell Batteriepass',
        text: 'Datenmodell orientiert an der deutschen Spezifikation für Batteriepass-Attribute.',
      },
      {
        mark: 'qr',
        code: 'ISO/IEC 18004 & GS1',
        short: 'QR- und Identifikator-Standard',
        text: 'QR-Kennzeichnung nach ISO/IEC 18004 mit GS1-kompatiblen Identifikatoren.',
      },
      {
        mark: 'privacy',
        code: 'Art. 28 DSGVO',
        short: 'Standard-AVV & individueller NDA',
        text: 'Auftragsverarbeitungsvertrag als Standard, individuelle Vertraulichkeitsvereinbarung auf Anfrage.',
      },
      {
        mark: 'export',
        code: 'JSON-LD / CSV',
        short: 'Offener Export · kein Lock-in',
        text: 'Vollständiger Datenexport in offenen Formaten – zur Übernahme in ERP/PLM oder bei einem Anbieterwechsel.',
      },
    ],
    security: {
      label: 'Datenhoheit & Vertragssicherheit',
      title: 'Ein Batteriepass muss über die Lebensdauer der Batterie verfügbar bleiben.',
      text: 'Deshalb setzen wir auf offene Formate statt proprietärer Strukturen und regeln Verfügbarkeit und Datenübergabe vertraglich.',
      points: [
        'Ihre Daten gehören Ihnen – Export jederzeit, auch bei einem Anbieterwechsel',
        'Auftragsverarbeitung nach Art. 28 DSGVO, NDA auf Anfrage',
        'Unterauftragsverarbeiter und Speicherorte in den Vertragsunterlagen offengelegt',
        'Keine proprietären Datenformate',
      ],
      cta: 'Sicherheits- & Architekturprofil anfragen',
      ctaSubject: 'Anfrage: Technisches Sicherheits- und Architekturprofil',
    },
  },

  roadmap: {
    label: 'Regulatorik & Branchen',
    title: 'Batterien zuerst – weitere Produktgruppen folgen über die ESPR',
    intro:
      'Für Batterien steht der Termin fest. Für weitere Produktgruppen legt die EU-Kommission die Anforderungen in delegierten Rechtsakten zur Ökodesign-Verordnung (EU) 2024/1781 fest.',
    more: { label: 'Zum Readiness-Check', href: ROUTES.readinessCheck },
    stats: [
      { value: '18.02.2027', label: 'Stichtag für den digitalen Batteriepass' },
      { value: '3', label: 'Batteriekategorien im Geltungsbereich: LMT, EV, Industrie über 2 kWh' },
      { value: 'Anhang XIII', label: 'legt die Inhalte des Batteriepasses fest' },
      { value: '3', label: 'Zugriffsstufen: Öffentlichkeit, berechtigtes Interesse, Behörden' },
    ],
    caption: 'Übersicht der Produktgruppen, Rechtsgrundlagen und Verfügbarkeit in DPP-Flash',
    columns: {
      group: 'Produktgruppe',
      legalBasis: 'Rechtsgrundlage',
      status: 'Regulatorischer Stand',
      availability: 'DPP-Flash',
    },
    rows: [
      {
        group: 'Batterien',
        scope: 'LMT, EV, Industrie über 2 kWh',
        legalBasis: 'Verordnung (EU) 2023/1542',
        status: 'Pflicht ab 18.02.2027',
        availability: 'Verfügbar',
        active: true,
      },
      {
        group: 'Textilien',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Priorisiert im Arbeitsplan, delegierter Rechtsakt ausstehend',
        availability: 'In Planung',
      },
      {
        group: 'Eisen & Stahl',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Priorisiert im Arbeitsplan, delegierter Rechtsakt ausstehend',
        availability: 'In Planung',
      },
      {
        group: 'Aluminium',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Priorisiert im Arbeitsplan, delegierter Rechtsakt ausstehend',
        availability: 'In Planung',
      },
      {
        group: 'Elektronik',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'Produktgruppenspezifische Anforderungen in Vorbereitung',
        availability: 'In Planung',
      },
    ],
    note: 'Fristen für ESPR-Produktgruppen ergeben sich erst aus den jeweiligen delegierten Rechtsakten. Wir nennen Termine, sobald sie verbindlich veröffentlicht sind.',
  },

  faq: {
    label: 'FAQ',
    title: 'Häufige Fragen',
    more: { label: 'Weitere Antworten im Blog', href: ROUTES.blog },
    items: [
      {
        question: 'Für welche Batterien ist ein Batteriepass vorgeschrieben?',
        answer:
          'Ab dem 18. Februar 2027 benötigen LMT-Batterien (z. B. für E-Bikes und E-Scooter), Traktionsbatterien für Elektrofahrzeuge sowie Industriebatterien mit einer Kapazität über 2 kWh einen digitalen Batteriepass, wenn sie in der EU in Verkehr gebracht oder in Betrieb genommen werden. Verantwortlich ist der Wirtschaftsakteur, der die Batterie in Verkehr bringt – in der Regel Hersteller oder Importeur.',
      },
      {
        question: 'Welche Unterlagen benötigen wir für den Start?',
        answer:
          'In der Regel genügen vorhandene technische Datenblätter, Prüfberichte, Sicherheitsdatenblätter und Lieferantennachweise. In der Demo prüfen wir anhand eines Ihrer Produkte, welche Pflichtfelder damit bereits abgedeckt sind.',
      },
      {
        question: 'Was passiert, wenn Lieferantendaten fehlen?',
        answer:
          'Fehlende Felder werden als offen gekennzeichnet. Über das Lieferanten-Portal fordern Sie die Angaben mit einem geschützten Upload-Link an; der Zulieferer benötigt dafür kein Kundenkonto. Werte werden weder geschätzt noch durch KI ergänzt.',
      },
      {
        question: 'Wie sind Datenschutz und Vertraulichkeit geregelt?',
        answer:
          'Wir schließen mit Ihnen einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Auf Wunsch vereinbaren wir vor dem Austausch von Unterlagen zusätzlich eine individuelle Vertraulichkeitsvereinbarung (NDA). Angaben zu Unterauftragsverarbeitern und Speicherorten erhalten Sie mit den Vertragsunterlagen.',
      },
      {
        question: 'Können wir unsere Daten exportieren?',
        answer:
          'Ja. Alle Batteriepass-Daten lassen sich jederzeit als JSON-LD und CSV exportieren – zur Übernahme in ERP- oder PLM-Systeme oder bei einem Anbieterwechsel.',
      },
      {
        question: 'Wer kann welche Daten im Batteriepass einsehen?',
        answer:
          'Die Verordnung unterscheidet zwischen öffentlich zugänglichen Informationen, Informationen für Personen mit berechtigtem Interesse (z. B. Recycler oder Reparaturbetriebe) und Informationen für Behörden. DPP-Flash bildet diese Stufen über rollenbasierte Zugriffsrechte ab.',
      },
    ],
    resource: {
      label: 'Arbeitshilfe · EU 2023/1542',
      title: 'Anhang XIII auf einen Blick',
      text: 'Alle Pflichtfelder, Zugriffsstufen und typische Datenquellen für den EU-Batteriepass – kompakt für Einkauf, QM und Geschäftsführung aufbereitet.',
      cta: {
        label: 'Checkliste anfordern (PDF)',
        href: `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent('Checkliste Anhang XIII anfordern')}`,
      },
      secondary: { label: 'Frage nicht dabei? Direkt anfragen', href: homeAnchor(ANCHORS.contact) },
    },
  },

  contact: {
    label: 'Kontakt',
    title: 'Demo anfragen',
    intro:
      'In einem persönlichen Termin zeigen wir den Ablauf anhand eines Beispielprodukts und klären, welche Daten für Ihr Portfolio erforderlich sind.',
    more: { label: 'Preise ansehen', href: ROUTES.pricing },
    fields: {
      name: 'Name',
      email: 'Geschäftliche E-Mail',
      emailPlaceholder: 'name@unternehmen.de',
      company: 'Unternehmen',
      message: 'Kurze Nachricht',
      messagePlaceholder: 'z. B. Batterietyp, Anzahl der Produkte, gewünschter Zeitplan',
    },
    requiredHint: 'Pflichtfelder sind mit * gekennzeichnet.',
    submit: 'Demo anfragen',
    subject: 'Demo-Anfrage über dppflash.de',
    privacy: {
      before: 'Ihre Angaben verwenden wir ausschließlich zur Bearbeitung Ihrer Anfrage. Weitere Informationen finden Sie in der ',
      link: 'Datenschutzerklärung',
      after: '.',
    },
    direct: {
      title: 'Direkter Kontakt',
      text: 'Sie erreichen uns auch direkt.',
      emailLabel: 'E-Mail',
      phoneLabel: 'Telefon',
      ndaTitle: 'Vertraulichkeit',
      ndaText: 'Auf Wunsch unterzeichnen wir vor dem ersten Austausch von Unterlagen eine individuelle NDA.',
    },
  },

  footer: {
    tagline: 'Digitale Batteriepässe für Hersteller und Importeure.',
    navLabel: 'Fußzeilen-Navigation',
    columns: [
      {
        title: 'Produkt',
        links: [
          { label: 'Plattform', href: homeAnchor(ANCHORS.platform) },
          { label: 'KI-Ingestion', href: ROUTES.ingestion },
          { label: 'Preise', href: ROUTES.pricing },
          { label: 'Beispiel-Batteriepass', href: ROUTES.samplePass },
          { label: 'Interaktive Demo', href: ROUTES.interactiveDemo },
        ],
      },
      {
        title: 'Ressourcen',
        links: [
          { label: 'Blog', href: ROUTES.blog },
          { label: 'Readiness-Check', href: ROUTES.readinessCheck },
          { label: 'Standards', href: homeAnchor(ANCHORS.standards) },
          { label: 'FAQ', href: homeAnchor(ANCHORS.faq) },
        ],
      },
      {
        title: 'Unternehmen',
        links: [
          { label: 'Über uns', href: ROUTES.about },
          ...(SITE_FLAGS.showCareers ? [{ label: 'Karriere', href: ROUTES.careers }] : []),
          ...(SITE_FLAGS.showInvestors ? [{ label: 'Investoren', href: ROUTES.investors }] : []),
          ...(SITE_FLAGS.showPartnerProgram ? [{ label: 'Partnerprogramm', href: ROUTES.partnerProgram }] : []),
          { label: 'Kontakt', href: homeAnchor(ANCHORS.contact) },
        ],
      },
      {
        title: 'Rechtliches',
        links: [
          { label: 'Impressum', href: ROUTES.imprint },
          { label: 'Datenschutz', href: ROUTES.privacy },
          { label: 'AGB', href: ROUTES.terms },
        ],
      },
    ],
    legal: { company: 'DPP-Flash', address: 'Pfarrer-Reinartz-Str. 11 · 53925 Kall', country: 'Deutschland' },
    copyright: 'DPP-Flash. Alle Rechte vorbehalten.',
  },
};
