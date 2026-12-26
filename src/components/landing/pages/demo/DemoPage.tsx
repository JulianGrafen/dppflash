import { CtaBand } from '../../page/CtaBand';
import { PageHero } from '../../page/PageHero';
import { SitePage, pageMetadata } from '../../page/SitePage';
import { ANCHORS, ROUTES, homeAnchor } from '../../tokens';
import { ButtonLink } from '../../ui/Button';
import { EnterpriseSection } from '../../ui/EnterpriseSection';
import { DemoWalkthrough } from './DemoWalkthrough';

/** Metadaten der Demo. Canonical immer /demo/, auch wenn die Seite unter /experience ausgeliefert wird. */
export const demoMetadata = pageMetadata({
  title: 'Interaktive Demo: vom PDF zum Batteriepass',
  description:
    'Sandbox ohne Login: Sehen Sie am Beispiel eines E-Bike-Akkus, wie aus Datenblättern und Zertifikaten ein strukturierter Batteriepass mit QR-Code entsteht.',
  path: ROUTES.interactiveDemo,
});

/** Interaktive Demo im Enterprise-Layout – gemeinsam genutzt von /demo/ und dem Legacy-Pfad /experience. */
export function DemoPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Interaktive Demo', href: ROUTES.interactiveDemo },
        ]}
        label="Interaktive Sandbox"
        title="Vom Dokumentenordner zum veröffentlichten Batteriepass."
        intro="Sechs Schritte am Beispiel eines E-Bike-Akkus: Sie steuern, wir simulieren. Ohne Login, ohne Setup – und mit dem Blick darauf, was Öffentlichkeit, Recycler und Behörden später sehen."
      />
      <EnterpriseSection tone="muted" labelledBy="sandbox">
        <h2 id="sandbox" className="sr-only">
          Sandbox
        </h2>
        <DemoWalkthrough />
      </EnterpriseSection>
      <CtaBand
        title="Bereit für Ihren echten Batteriepass?"
        text="In der kostenlosen Pilotphase begleiten wir Sie von den ersten PDFs bis zum QR-Code."
        actions={
          <>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} size="lg">
              Pilot anfragen
            </ButtonLink>
            <ButtonLink href={ROUTES.pricing} variant="secondary" size="lg">
              Preise ansehen
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
