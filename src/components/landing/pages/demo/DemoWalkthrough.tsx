'use client';

// Interaktive Sandbox: simuliert den Weg vom Dokumentenordner zum veröffentlichten Batteriepass.
// Alle Daten sind Beispieldaten (VoltStride Pack 720, fiktiver Hersteller Rheinwerk Cycles).
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileText, QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '../../icons';
import { CARD, FOCUS_RING, ROUTES } from '../../tokens';
import { Button, ButtonLink } from '../../ui/Button';

interface DemoStep {
  label: string;
  title: string;
  text: string;
}

const STEPS: DemoStep[] = [
  {
    label: 'Kontext',
    title: 'Neuer Pass: VoltStride Pack 720',
    text: 'Ein 720-Wh-E-Bike-Akku für den EU-Markt, von einem mittelgroßen Hersteller ohne eigene Compliance-Abteilung. Als LMT-Batterie braucht er ab 18.02.2027 einen Batteriepass.',
  },
  {
    label: 'Dokumente',
    title: 'Mit vorhandenen Unterlagen starten',
    text: 'Datenblätter, CE-Zertifikate und Herstellererklärungen hochladen. DPP-Flash liest die PDFs – ohne manuelles Abtippen.',
  },
  {
    label: 'KI-Extraktion',
    title: 'Felder werden dem Schema zugeordnet',
    text: 'Jede Zeile zeigt Konfidenz und Quelldatei. Unsichere Werte werden markiert und zur Prüfung gestellt; nichts wird erfunden.',
  },
  {
    label: 'Entwurf',
    title: 'Vollständigkeit auf einen Blick',
    text: 'Gruppierte Abschnitte, Pflichtfelder und zu jedem Wert der Beleg aus Ihren Dokumenten.',
  },
  {
    label: 'Freigabe',
    title: 'Prüfen, freigeben, veröffentlichen',
    text: 'Nach der Freigabe erzeugt DPP-Flash den GS1 Digital Link, archiviert die Version mit Audit-Trail und generiert den QR-Code.',
  },
  {
    label: 'Öffentlich',
    title: 'Ein QR-Code, abgestufte Sichten',
    text: 'Öffentlichkeit, Recycler und Behörden sehen jeweils die für sie bestimmten Daten – wie in der Verordnung vorgesehen.',
  },
];

const DOCS = [
  { name: 'voltstride_pack_720_specs.pdf', size: '2,2 MB', type: 'Datenblatt' },
  { name: 'battery_ce_2025.pdf', size: '520 KB', type: 'Zertifikat' },
  { name: 'hersteller_deklaration.pdf', size: '185 KB', type: 'Erklärung' },
];

const EXTRACTED = [
  { field: 'Chemie', value: 'Li-Ion LFP', confidence: 96 },
  { field: 'Nennenergie', value: '720 Wh', confidence: 98 },
  { field: 'Spannung / Kapazität', value: '48 V · 15 Ah', confidence: 97 },
  { field: 'Gewicht', value: '4,1 kg', confidence: 95 },
  { field: 'Zyklenlebensdauer', value: '≥ 1.000 Zyklen', confidence: 93 },
  { field: 'Recyceltes Lithium', value: '18 %', confidence: 88 },
  { field: 'CO₂-Fußabdruck', value: '58 kg CO₂e', confidence: 92 },
];

const DRAFT = [
  {
    group: 'Produkt & Verantwortung',
    rows: [
      ['Produkt', 'VoltStride Pack 720', 'specs.pdf'],
      ['GTIN', '04058912345678', 'specs.pdf'],
      ['Verantwortlicher', 'Rheinwerk Cycles GmbH (DE)', 'deklaration.pdf'],
    ],
  },
  {
    group: 'Konformität',
    rows: [
      ['CE-Kennzeichnung', 'Ja · 2025-03', 'ce_2025.pdf'],
      ['EU-Konformitätserklärung', 'Hinterlegt', 'deklaration.pdf'],
    ],
  },
  {
    group: 'Zusammensetzung & Lebensdauer',
    rows: [
      ['Chemie', 'Li-Ion LFP', 'specs.pdf'],
      ['Recyceltes Lithium', '18 %', 'specs.pdf'],
      ['Zyklenlebensdauer', '≥ 1.000 Zyklen', 'specs.pdf'],
    ],
  },
];

const RELEASE = ['GS1 Digital Link erzeugen', 'Version mit Audit-Trail archivieren', 'QR-Code generieren', 'Pass veröffentlichen'];

const VIEWS = [
  { role: 'Öffentlichkeit', sees: 'Herkunft, Material, Recycling' },
  { role: 'Recycler', sees: 'Zusammensetzung, Demontage' },
  { role: 'Behörden', sees: 'Vollständiger Nachweis' },
];

/** Konfidenz-Schwelle, ab der ein Wert ohne manuelle Prüfung vorgemerkt wird (Demo). */
const REVIEW_THRESHOLD = 90;

export function DemoWalkthrough() {
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <ol className="space-y-1">
          {STEPS.map((item, i) => (
            <li key={item.label}>
              <button
                type="button"
                aria-current={i === index ? 'step' : undefined}
                onClick={() => setIndex(i)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-ctl px-3 py-2.5 text-left text-sm transition-colors',
                  i === index ? 'bg-surface text-ink ring-1 ring-line' : 'text-ink-muted hover:text-ink',
                  FOCUS_RING,
                )}
              >
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-ctl border text-xs font-semibold tabular-nums',
                    i < index && 'border-brand bg-brand text-white',
                    i === index && 'border-brand text-brand',
                    i > index && 'border-line text-ink-muted',
                  )}
                >
                  {i < index ? <Check {...ICON_PROPS} className="size-3.5" /> : i + 1}
                </span>
                {item.label}
              </button>
            </li>
          ))}
        </ol>

        <div aria-live="polite" className="mt-8 border-t border-line pt-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-brand">
            Schritt {index + 1} · {step.label}
          </p>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink text-balance">{step.title}</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">{step.text}</p>
        </div>

        <div className="mt-8 flex gap-3">
          <Button variant="secondary" onClick={() => setIndex(index - 1)} disabled={index === 0}>
            <ArrowLeft {...ICON_PROPS} className="size-4" />
            Zurück
          </Button>
          {last ? (
            <ButtonLink href={ROUTES.samplePass}>Öffentlichen Pass öffnen</ButtonLink>
          ) : (
            <Button onClick={() => setIndex(index + 1)}>
              Weiter
              <ArrowRight {...ICON_PROPS} className="size-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="lg:col-span-8">
        <div className="overflow-hidden rounded-box border border-line bg-surface">
          <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-muted px-4 py-2.5 text-xs text-ink-muted">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-ctl bg-emerald-500" />
              app.dppflash.de/passports/new
            </span>
            <span className="hidden sm:inline">Rheinwerk Cycles · Pilot</span>
          </div>
          <div className="min-h-[26rem] p-5 sm:p-8">
            <StepScreen index={index} />
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-muted">Simulation mit Beispieldaten – es werden keine Daten übertragen.</p>
      </div>
    </div>
  );
}

function StepScreen({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div>
          <p className="text-sm text-ink-muted">LMT-Batterie · Verordnung (EU) 2023/1542</p>
          <h3 className="mt-1 text-2xl font-medium tracking-tight text-ink">VoltStride Pack 720</h3>
          <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-box border border-line bg-line sm:grid-cols-3">
            {[
              ['Batteriekategorie', 'LMT (E-Bike)'],
              ['Pflicht ab', '18.02.2027'],
              ['Energie', '720 Wh'],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface p-4">
                <dt className="text-sm text-ink-muted">{label}</dt>
                <dd className="mt-1 text-lg font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 leading-relaxed text-ink-muted">
            Ausgangslage: Datenblätter und Zertifikate liegen als PDF vor, Lieferantendaten verstreut in E-Mails.
          </p>
        </div>
      );
    case 1:
      return (
        <div>
          <div className="rounded-box border border-dashed border-slate-300 bg-surface-muted p-6 text-center text-sm text-ink-muted">
            Dokumente hier ablegen · Datenblätter, Zertifikate, Lieferantenerklärungen
          </div>
          <ul className="mt-5 divide-y divide-line rounded-box border border-line">
            {DOCS.map((doc) => (
              <li key={doc.name} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span className="flex min-w-0 items-center gap-3">
                  <FileText {...ICON_PROPS} className="size-4 shrink-0 text-brand" />
                  <span className="truncate text-ink">{doc.name}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3 text-ink-muted">
                  <span className="hidden sm:inline">{doc.type} · {doc.size}</span>
                  <span className="rounded-ctl bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-800">Angehängt</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 2:
      return (
        <div>
          <p className="text-sm text-ink-muted">Quelle: voltstride_pack_720_specs.pdf</p>
          <table className="mt-4 w-full text-left text-sm">
            <caption className="sr-only">Extrahierte Felder mit Konfidenz</caption>
            <thead className="text-ink-muted">
              <tr className="border-b border-line">
                <th scope="col" className="pb-2 font-medium">Feld</th>
                <th scope="col" className="pb-2 font-medium">Wert</th>
                <th scope="col" className="pb-2 text-right font-medium">Konfidenz</th>
              </tr>
            </thead>
            <tbody>
              {EXTRACTED.map((row) => (
                <tr key={row.field} className="border-b border-line">
                  <td className="py-2.5 text-ink-muted">{row.field}</td>
                  <td className="py-2.5 font-medium text-ink">{row.value}</td>
                  <td className="py-2.5 text-right">
                    <span
                      className={cn(
                        'rounded-ctl px-1.5 py-0.5 text-xs font-medium tabular-nums',
                        row.confidence >= REVIEW_THRESHOLD ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800',
                      )}
                    >
                      {row.confidence} %{row.confidence < REVIEW_THRESHOLD && ' · prüfen'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 3:
      return (
        <div className="space-y-5">
          {DRAFT.map((section) => (
            <section key={section.group}>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">{section.group}</h3>
              <dl className="mt-2 divide-y divide-line rounded-box border border-line">
                {section.rows.map(([label, value, source]) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] items-center gap-3 px-4 py-2.5 text-sm">
                    <dt className="text-ink-muted">{label}</dt>
                    <dd className="font-medium text-ink">{value}</dd>
                    <dd className="hidden rounded-ctl border border-line px-1.5 py-0.5 text-xs text-ink-muted sm:block">{source}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      );
    case 4:
      return (
        <ol className="space-y-3">
          {RELEASE.map((item, i) => (
            <li key={item} className={cn(CARD, 'flex items-center gap-4 p-4')}>
              <span className="flex size-8 items-center justify-center rounded-ctl bg-brand text-white">
                <Check {...ICON_PROPS} className="size-4" />
              </span>
              <span className="text-ink">
                <span className="mr-2 text-sm tabular-nums text-ink-muted">{String(i + 1).padStart(2, '0')}</span>
                {item}
              </span>
            </li>
          ))}
        </ol>
      );
    default:
      return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
          <div className="flex size-36 items-center justify-center rounded-box border border-line bg-surface-muted">
            <QrCode {...ICON_PROPS} strokeWidth={1} className="size-24 text-ink" />
          </div>
          <div>
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Zugriffsstufen</caption>
              <thead className="text-ink-muted">
                <tr className="border-b border-line">
                  <th scope="col" className="pb-2 font-medium">Rolle</th>
                  <th scope="col" className="pb-2 font-medium">Sieht</th>
                </tr>
              </thead>
              <tbody>
                {VIEWS.map((view) => (
                  <tr key={view.role} className="border-b border-line">
                    <td className="py-2.5 font-medium text-ink">{view.role}</td>
                    <td className="py-2.5 text-ink-muted">{view.sees}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ButtonLink href={ROUTES.samplePass} variant="secondary" className="mt-5">
              Beispiel-Batteriepass öffnen
            </ButtonLink>
          </div>
        </div>
      );
  }
}
