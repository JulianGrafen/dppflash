import { cn } from '@/lib/utils';
import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { SplitText } from '@/components/landing/page/blocks';
import { CONTACT_CONFIG, DISPLAY, ROUTES } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { CheckList } from '@/components/landing/ui/CheckList';
import { Label, EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Karriere',
  description:
    'Karriere bei DPP-Flash: aktuell keine offenen Stellen. Initiativbewerbungen für die nächste Wachstumsphase sind willkommen.',
  path: ROUTES.careers,
});

const APPLY = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent('Initiativbewerbung DPP-Flash')}`;

export default function CareersPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Karriere', href: ROUTES.careers },
        ]}
        label="Karriere"
        title="Mit uns Compliance für den Mittelstand skalieren."
        intro="DPP-Flash baut die Plattform für EU-Digitale Produktpässe – gründergeführt, schlank und mit klarem Fokus auf den Produktlaunch."
      />

      <EnterpriseSection tone="muted" labelledBy="stand">
        <SplitText
          aside={
            <>
              <Label>Stand</Label>
              <h2 id="stand" className={cn('mt-4 text-3xl text-ink sm:text-4xl', DISPLAY)}>
                Aktuell keine offenen Stellen.
              </h2>
            </>
          }
        >
          <p>
            Wir stellen bewusst erst in der nächsten Wachstumsphase ein. Bis dahin konzentrieren wir uns auf Produkt,
            Pilotkunden und den Launch zur Batteriepass-Pflicht ab 18.02.2027.
          </p>
          <CheckList
            items={[
              'Gründergeführtes Team mit kurzen Entscheidungswegen',
              'Produkt an der Schnittstelle von Regulierung, Daten und KI',
              'Kunden aus dem industriellen Mittelstand',
            ]}
          />
        </SplitText>
      </EnterpriseSection>

      <CtaBand
        title="Initiativbewerbung."
        text="Sie möchten später mit uns arbeiten? Schreiben Sie uns eine kurze Nachricht mit Profil und Motivation – wir melden uns, sobald passende Rollen entstehen."
        actions={
          <>
            <ButtonLink href={APPLY} size="lg">
              E-Mail senden
            </ButtonLink>
            <ButtonLink href={ROUTES.about} variant="secondary" size="lg">
              Team kennenlernen
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
