import { FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '@/components/landing/icons';
import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { SplitText, StepCards } from '@/components/landing/page/blocks';
import { ANCHORS, DISPLAY, ROUTES, homeAnchor } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { CheckList } from '@/components/landing/ui/CheckList';
import { Label, SectionHeader, EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'KI-Ingestion: Von Lieferanten-Dokumenten zu Passdaten',
  description:
    'PDFs, Stücklisten, Prüfberichte und Zertifikate hochladen: Die KI extrahiert Pass-Felder mit Konfidenz und Quellenreferenz – geprüft, bevor etwas veröffentlicht wird.',
  path: ROUTES.ingestion,
});

const EXTRACTED: { field: string; value: string; confidence: number }[] = [
  { field: 'cell.chemistry', value: 'Li-Ion LFP', confidence: 96 },
  { field: 'cell.energy_kwh', value: '0,72 (720 Wh)', confidence: 98 },
  { field: 'material.lithium_recycled', value: '18 % recycelt', confidence: 88 },
  { field: 'cell.voltage_v', value: '48 V', confidence: 97 },
  { field: 'co2.kg', value: '58 kg CO₂e', confidence: 92 },
  { field: 'conformity.ce', value: 'Ja', confidence: 99 },
];

/** Grenzwert, ab dem ein Wert vorgemerkt statt zur Prüfung gestellt wird (nur Darstellung). */
const REVIEW_THRESHOLD = 90;

function IngestionPanel() {
  return (
    <figure className="overflow-hidden rounded-box border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-muted px-4 py-2.5">
        <span className="truncate tabular-nums text-xs text-ink-muted">ingest / VoltStride Pack 720</span>
        <span className="rounded-ctl border border-line-strong bg-surface px-1.5 py-0.5 tabular-nums text-[11px] text-ink-muted">
          Beispieldaten
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm">
        <span className="flex min-w-0 items-center gap-2 text-ink">
          <FileText {...ICON_PROPS} className="size-4 shrink-0 text-ink-muted" />
          <span className="truncate font-medium">voltstride_pack_720_specs.pdf</span>
        </span>
        <span className="shrink-0 tabular-nums text-[11px] text-ink-muted">14 S. · verarbeitet</span>
      </div>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Beispielhaft extrahierte Felder mit Konfidenz</caption>
        <thead className="border-b border-line bg-surface-muted text-[11px] uppercase tracking-[0.08em] text-ink-muted">
          <tr>
            <th scope="col" className="px-4 py-2 font-semibold">Feld</th>
            <th scope="col" className="px-4 py-2 font-semibold">Wert</th>
            <th scope="col" className="px-4 py-2 text-right font-semibold">Konfidenz</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {EXTRACTED.map(({ field, value, confidence }) => (
            <tr key={field}>
              <td className="px-4 py-2.5 tabular-nums text-xs text-ink-muted">{field}</td>
              <td className="px-4 py-2.5 font-medium text-ink">{value}</td>
              <td className="px-4 py-2.5 text-right">
                <span
                  className={cn(
                    'rounded-ctl border px-1.5 py-0.5 tabular-nums text-[11px]',
                    confidence >= REVIEW_THRESHOLD
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-amber-200 bg-amber-50 text-amber-800',
                  )}
                >
                  {confidence} %
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="border-t border-line px-4 py-3 text-xs text-ink-muted">
        Jeder Wert mit Beleg im Quelldokument · Werte unter {REVIEW_THRESHOLD} % gehen in die Prüfung
      </figcaption>
    </figure>
  );
}

export default function IngestionPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Plattform', href: homeAnchor(ANCHORS.platform) },
          { label: 'KI-Ingestion', href: ROUTES.ingestion },
        ]}
        label="Plattform · KI-Ingestion"
        title="Von Lieferanten-Dokumenten zu strukturierten Passdaten."
        intro="Laden Sie PDFs, Stücklisten, Prüfberichte oder Zertifikate hoch. Die KI liest Tabellen und gescannte Seiten, extrahiert Pass-Felder mit Konfidenz und Quellenreferenz – und stellt alles zur Prüfung bereit, bevor etwas veröffentlicht wird."
        actions={
          <>
            <ButtonLink href={ROUTES.interactiveDemo} size="lg">
              Demo ausprobieren
            </ButtonLink>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} variant="secondary" size="lg">
              Pilot anfragen
            </ButtonLink>
          </>
        }
        aside={<IngestionPanel />}
      />

      <EnterpriseSection tone="muted" labelledBy="pipeline">
        <SplitText
          aside={
            <>
              <Label>Pipeline</Label>
              <h2 id="pipeline" className={cn('mt-4 text-3xl text-ink sm:text-4xl', DISPLAY)}>
                Unstrukturierte Unterlagen rein. Geprüfte Passdaten raus.
              </h2>
            </>
          }
        >
          <p>
            Die Pipeline verarbeitet native PDFs inklusive Tabellen und Diagrammen sowie gescannte Unterlagen per OCR.
            Werte mit hoher Konfidenz werden vorgemerkt, Grenzfälle landen in der Prüf-Warteschlange. Keine KI-Ausgabe
            wird ungeprüft übernommen: Jeder Wert ist nachvollziehbar, jede Quelle einen Klick entfernt.
          </p>
          <CheckList
            items={[
              'Native PDFs, Tabellen, CSV/XLSX und Bild-OCR',
              'Jede Extraktion mit Herkunft und Konfidenz',
              'Zuordnung zum Pass-Schema (Batterie, Ökodesign)',
              'Freigabe vor Veröffentlichung und QR-Code',
            ]}
          />
          <p className="text-base">
            Lieferanten-Workflows zur automatischen Nachverfolgung fehlender Daten befinden sich im Ausbau; der aktuelle
            Stand deckt den Kernpfad Dokument → strukturierter Pass ab.
          </p>
        </SplitText>
      </EnterpriseSection>

      <EnterpriseSection labelledBy="ablauf">
        <SectionHeader
          id="ablauf"
          label="Ablauf"
          title="So läuft die Ingestion."
          more={{ label: 'Beispiel-Batteriepass ansehen', href: ROUTES.samplePass }}
        />
        <StepCards
          columns={4}
          items={[
            { title: 'Hochladen', text: 'PDFs, Tabellen und Zertifikate in einen gesicherten Upload – oder aus Ihrer bestehenden Ablage.' },
            { title: 'KI liest', text: 'Extraktion mit Konfidenz und Zuordnung zum Batterie- bzw. Ökodesign-Schema.' },
            { title: 'Prüfen', text: 'Prüf-Warteschlange für unsichere Werte; Belege bleiben mit jedem Feld verknüpft.' },
            { title: 'In den Pass übernehmen', text: 'Freigegebene Daten fließen in den Entwurf – bereit für GS1 Digital Link und QR-Code.' },
          ]}
        />
      </EnterpriseSection>

      <CtaBand
        tone="muted"
        title="Ingestion in der Sandbox testen."
        text="In der interaktiven Demo sehen Sie Upload, KI-Extraktion und Pass-Prüfung am Beispiel VoltStride Pack 720."
        actions={
          <>
            <ButtonLink href={ROUTES.interactiveDemo} size="lg">
              Zur Demo
            </ButtonLink>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} variant="secondary" size="lg">
              Kontakt aufnehmen
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
