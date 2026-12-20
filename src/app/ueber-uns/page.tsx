import Image, { type StaticImageData } from 'next/image';
import { Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import julian from '@/components/landing/assets/team/julian-graefen.jpg';
import nick from '@/components/landing/assets/team/nick-schmitz.jpg';
import nico from '@/components/landing/assets/team/nico-bergstreiser.jpg';
import { ICON_PROPS } from '@/components/landing/icons';
import { CtaBand } from '@/components/landing/page/CtaBand';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { SplitText, StepCards } from '@/components/landing/page/blocks';
import { ANCHORS, CARD, DISPLAY, FOCUS_RING, ROUTES, homeAnchor } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { CheckList } from '@/components/landing/ui/CheckList';
import { Label, SectionHeader, EnterpriseSection } from '@/components/landing/ui/EnterpriseSection';

export const metadata = pageMetadata({
  title: 'Über uns',
  description:
    'DPP-Flash automatisiert den Digitalen Produktpass für europäische Hersteller: Compliance-Daten aus Dokumenten, Lücken in der Lieferkette schließen, Pässe mit QR-Code veröffentlichen.',
  path: ROUTES.about,
});

interface Founder {
  name: string;
  role: string;
  photo: StaticImageData;
  points: string[];
  linkedin: string;
  email: string;
}

const FOUNDERS: Founder[] = [
  {
    name: 'Julian Gräfen',
    role: 'CEO · Technischer Gründer',
    photo: julian,
    points: ['Verantwortet Produkt und Architektur', 'Seit 2020 SaaS-Gründer, M.A. Betriebswirtschaft'],
    linkedin: 'https://www.linkedin.com/in/julian-gr%C3%A4fen-959846203/',
    email: 'julian.graefen@dppflash.de',
  },
  {
    name: 'Nico Bergstreiser',
    role: 'Co-CEO & CMO',
    photo: nico,
    points: ['Verantwortet Markt und Positionierung', 'Finalist Gründerwettbewerb Nordhessen 2026'],
    linkedin: 'https://www.linkedin.com/in/nico-bergstreiser-bb52523a4/',
    email: 'nico.bergstreiser@dppflash.de',
  },
  {
    name: 'Nick Schmitz',
    role: 'CTO · Software Engineering',
    photo: nick,
    points: ['Leitet die technische Entwicklung', 'Zuvor Backend-Engineering bei karriere tutor und SAP'],
    linkedin: 'https://www.linkedin.com/in/nick-schmitz/',
    email: 'nick.schmitz@dppflash.de',
  },
];

export default function AboutPage() {
  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: 'Über uns', href: ROUTES.about },
        ]}
        label="Unternehmen"
        title="Wir automatisieren den Digitalen Produktpass für europäische Hersteller."
        intro="Aus vorhandenen Dokumenten werden prüffähige Produktpässe mit QR-Code. Mit Sitz in Kall, NRW."
      />

      <EnterpriseSection tone="muted" labelledBy="warum">
        <SplitText
          aside={
            <>
              <Label>Warum es uns gibt</Label>
              <h2 id="warum" className={cn('mt-4 text-3xl text-ink sm:text-4xl', DISPLAY)}>
                Regulierung trifft auf fragmentierte Daten.
              </h2>
            </>
          }
        >
          <p>
            Die Ökodesign-Verordnung verlangt maschinenlesbare Produktdaten. Heute liegen sie verstreut in PDFs und
            E-Mails. DPP-Flash führt sie automatisch zusammen, ohne ein weiteres Implementierungsprojekt.
          </p>
        </SplitText>
      </EnterpriseSection>

      <EnterpriseSection labelledBy="was">
        <SectionHeader
          id="was"
          label="Was wir bauen"
          title="Vom Dokument zum veröffentlichten Produktpass."
          more={{ label: 'Mehr zur KI-Ingestion', href: ROUTES.ingestion }}
        />
        <StepCards
          items={[
            { title: 'Daten aus Dokumenten', points: ['KI-Extraktion aus PDFs und Zertifikaten'] },
            { title: 'Lücken schließen', points: ['Fehlende Angaben gezielt bei Lieferanten anfragen'] },
            { title: 'Pass veröffentlichen', points: ['GS1 Digital Link, versioniert, mit QR-Code'] },
          ]}
        />
      </EnterpriseSection>


      <EnterpriseSection tone="muted" labelledBy="team">
        <SectionHeader
          id="team"
          label="Gründerteam"
          title="Drei Gründer, eine Produktvision."
          intro="Produkt, Technik und Markt aus einer Hand."
        />
        <ul className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {FOUNDERS.map((founder) => (
            <li key={founder.name} className={cn(CARD, 'flex flex-col p-6')}>
              <div className="flex items-center gap-4">
                <Image
                  src={founder.photo}
                  alt={`Porträt ${founder.name}`}
                  className="size-16 rounded-ctl object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-ink">{founder.name}</h3>
                  <p className="text-sm text-brand">{founder.role}</p>
                </div>
              </div>
              <CheckList items={founder.points} className="mb-6 mt-5" />
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm">
                <a href={founder.linkedin} className={cn('rounded-ctl font-medium text-brand hover:text-brand-hover', FOCUS_RING)}>
                  LinkedIn
                </a>
                <a
                  href={`mailto:${founder.email}`}
                  className={cn('inline-flex items-center gap-1.5 rounded-ctl text-ink-muted hover:text-ink', FOCUS_RING)}
                >
                  <Mail {...ICON_PROPS} className="size-4" />
                  E-Mail
                </a>
              </div>
            </li>
          ))}
        </ul>
      </EnterpriseSection>

      <EnterpriseSection labelledBy="stand">
        <SectionHeader id="stand" label="Meilensteine" title="Wo wir stehen." />
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <ol className="relative space-y-8 border-l border-line pl-8 lg:col-span-7">
            {[
              {
                when: '2026',
                text: 'MVP live, Pilotphase mit Herstellern in Deutschland.',
              },
              {
                when: 'Anfang 2027',
                text: 'Marktstart zur Batteriepass-Pflicht am 18.02.2027.',
              },
            ].map(({ when, text }) => (
              <li key={when} className="relative">
                <span aria-hidden="true" className="absolute -left-[2.3rem] top-1.5 size-3 rounded-ctl border-2 border-brand bg-surface" />
                <p className="text-sm font-medium uppercase tracking-[0.08em] text-brand">{when}</p>
                <p className="mt-2 text-lg leading-relaxed text-ink">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </EnterpriseSection>

      <CtaBand
        title="Lernen Sie uns kennen."
        text="Demo ansehen oder Pilotphase besprechen."
        actions={
          <>
            <ButtonLink href={homeAnchor(ANCHORS.contact)} size="lg">
              Kontakt aufnehmen
            </ButtonLink>
            <ButtonLink href={ROUTES.interactiveDemo} variant="secondary" size="lg">
              Zur Demo
            </ButtonLink>
          </>
        }
      />
    </SitePage>
  );
}
