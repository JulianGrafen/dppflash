import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '@/components/landing/icons';
import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { PlanFinder } from '@/components/landing/pages/pricing/PlanFinder';
import { PricingPlans } from '@/components/landing/pages/pricing/PricingPlans';
import {
  COMPARISON,
  COMPARISON_PLANS,
  PRICING_FAQ,
} from '@/components/landing/pages/pricing/data';
import { ANCHORS, CARD, DISPLAY, ROUTES, homeAnchor } from '@/components/landing/tokens';
import { Accordion } from '@/components/landing/ui/Accordion';
import { ButtonLink } from '@/components/landing/ui/Button';
import { CheckList } from '@/components/landing/ui/CheckList';
import { Label, SectionHeader, EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Preise',
  description:
    'Fünf Self-Service-Stufen ab 79 € pro Monat mit festem Pass-Kontingent. 21 Tage Pilot kostenlos, keine Setup-Gebühren, keine Gebühr pro Pass.',
  path: ROUTES.pricing,
});

export default function PricingPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Preise', href: ROUTES.pricing },
        ]}
        label="Preise"
        title="Pauschalpreise mit festem Pass-Kontingent. Ohne Gebühr pro Pass."
        intro="Fünf Stufen ab 79 € pro Monat. Der Monatspreis ist der Gesamtpreis – Setup-Gebühren oder Zusatzkosten pro Pass fallen innerhalb Ihres Plans nicht an."
      />

      <EnterpriseSection tone="muted" labelledBy="plaene" className="border-t-0">
        <h2 id="plaene" className="sr-only">
          Pläne
        </h2>
        <PricingPlans />
      </EnterpriseSection>

      <EnterpriseSection labelledBy="kontingent">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Label>Kontingent</Label>
            <h2 id="kontingent" className={cn('mt-4 text-3xl text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]', DISPLAY)}>
              Ihr Plan enthält seine Pässe.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Keine Gebühr pro Pass, keine Setup-Gebühren, keine Mindestlaufzeit. Wählen Sie die Anzahl
              benötigter Pässe – der Rechner zeigt den kleinsten passenden Plan.
            </p>
            <CheckList
              className="mt-8"
              items={[
                'Pauschalpreis – nichts wird nach Verbrauch abgerechnet',
                'Wechsel zwischen den Stufen zum nächsten Abrechnungszyklus',
                'Daten und Versionen bleiben bei jedem Wechsel erhalten',
              ]}
            />
          </div>
          <div className="lg:col-span-7">
            <PlanFinder />
          </div>
        </div>
      </EnterpriseSection>

      <EnterpriseSection tone="muted" labelledBy="vergleich">
        <SectionHeader
          id="vergleich"
          label="Vergleich"
          title="Alle Funktionen im Überblick."
          intro="Lieferantenportal und GS1 Digital Link sind in jedem Plan enthalten. KI-Extraktion ab Starter, API ab Growth."
        />
        <ComparisonTable />
      </EnterpriseSection>

      <EnterpriseSection labelledBy="preis-faq">
        <SectionHeader
          id="preis-faq"
          label="FAQ"
          title="Häufige Fragen zu Preisen."
          more={{ label: 'Alle Fragen zur Plattform', href: homeAnchor(ANCHORS.faq) }}
        />
        <Accordion items={PRICING_FAQ} className="mt-12" />
      </EnterpriseSection>

      <CtaBand
        tone="muted"
        title="21-Tage-Pilot starten."
        text="Growth-Funktionsumfang auf Ihren eigenen Daten, bis zu 3 echte Pässe. Keine Kreditkarte, keine Setup-Gebühr."
        actions={
          <>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} size="lg">
              Pilot anfragen
            </ButtonLink>
            <ButtonLink href={ROUTES.interactiveDemo} variant="secondary" size="lg">
              Interaktive Demo
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}

function ComparisonTable() {
  return (
    <div className={cn(CARD, 'relative mt-12 overflow-x-auto')}>
      <table className="w-full min-w-[44rem] text-left text-sm">
        <caption className="sr-only">Funktionsvergleich der Pläne</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="w-[28%] px-5 py-4 font-medium text-ink-muted">
              Funktion
            </th>
            {COMPARISON_PLANS.map((plan) => (
              <th
                key={plan}
                scope="col"
                className={cn('px-4 py-4 text-center font-semibold', plan === 'Growth' ? 'text-brand' : 'text-ink')}
              >
                {plan}
              </th>
            ))}
          </tr>
        </thead>
        {COMPARISON.map((group) => (
          <tbody key={group.title}>
            <tr className="bg-surface-muted">
              <th
                scope="rowgroup"
                colSpan={COMPARISON_PLANS.length + 1}
                className="px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted"
              >
                {group.title}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.feature} className="border-t border-line">
                <th scope="row" className="px-5 py-3.5 font-normal text-ink">
                  {row.feature}
                </th>
                {row.values.map((value, index) => (
                  <td key={COMPARISON_PLANS[index]} className="px-4 py-3.5 text-center text-ink-muted">
                    <CellValue value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

function CellValue({ value }: { value: string | boolean }) {
  if (value === true)
    return (
      <>
        <Check {...ICON_PROPS} className="mx-auto size-4 text-brand" />
        <span className="sr-only">enthalten</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Minus {...ICON_PROPS} className="mx-auto size-4 text-slate-300" />
        <span className="sr-only">nicht enthalten</span>
      </>
    );
  return <span className="tabular-nums">{value}</span>;
}
