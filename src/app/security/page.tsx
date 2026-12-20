import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '@/components/landing/icons';
import { PageHero } from '@/components/landing/page/PageHero';
import { SitePage, pageMetadata } from '@/components/landing/page/SitePage';
import { ArchitectureFlow } from '@/components/landing/sections/ArchitectureFlow';
import { CARD, LABEL, ROUTES } from '@/components/landing/tokens';
import { ButtonLink } from '@/components/landing/ui/Button';
import { EnterpriseSection, SectionHeader } from '@/components/landing/ui/EnterpriseSection';
import { TextLink } from '@/components/landing/ui/TextLink';
import { ARCHITECTURE_FLOW } from '@/data/architecture';
import { SECURITY_CENTER, type SecurityStatus } from '@/data/security';

const content = SECURITY_CENTER;

export const metadata = {
  ...pageMetadata({ title: content.meta.title, description: content.meta.description, path: ROUTES.security }),
  // Grundgerüst: erst indexieren, wenn Hosting und Unterauftragsverarbeiter final eingetragen sind.
  robots: { index: false, follow: true },
};

const STATUS_CLASSES: Record<SecurityStatus, string> = {
  documented: 'border-brand/30 text-brand',
  onRequest: 'border-line-strong text-ink-muted',
};

export default function SecurityPage() {
  const { hero, hosting, subprocessors, avv, nda, statusLabels } = content;

  return (
    <SitePage>
      <PageHero
        breadcrumb={[
          { label: 'Startseite', href: '/' },
          { label: hero.label, href: ROUTES.security },
        ]}
        label={hero.label}
        title={hero.title}
        intro={hero.intro}
        meta={[hosting.label, subprocessors.label, avv.label, nda.label]}
      />

      {/* Architektur */}
      <EnterpriseSection tone="muted" labelledBy="architecture-title">
        <ArchitectureFlow id="architecture" content={ARCHITECTURE_FLOW.de} hideCta />
      </EnterpriseSection>

      {/* Hosting & Daten */}
      <EnterpriseSection id={hosting.id} labelledBy={`${hosting.id}-title`}>
        <SectionHeader id={`${hosting.id}-title`} label={hosting.label} title={hosting.title} intro={hosting.intro} />
        <div className={cn(CARD, 'mt-10 overflow-x-auto')}>
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">{hosting.title}</caption>
            <thead className="border-b border-line bg-surface-muted text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Thema</th>
                <th scope="col" className="px-5 py-3 font-medium">Regelung</th>
                <th scope="col" className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {hosting.facts.map((fact) => (
                <tr key={fact.topic}>
                  <th scope="row" className="px-5 py-3.5 font-medium text-ink">{fact.topic}</th>
                  <td className="px-5 py-3.5 text-ink-muted">{fact.value}</td>
                  <td className="px-5 py-3.5">
                    <span className={cn('inline-flex rounded-ctl border px-1.5 py-0.5 text-[11px] leading-4', STATUS_CLASSES[fact.status])}>
                      {statusLabels[fact.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </EnterpriseSection>

      {/* Unterauftragsverarbeiter */}
      <EnterpriseSection id={subprocessors.id} tone="muted" labelledBy={`${subprocessors.id}-title`}>
        <SectionHeader
          id={`${subprocessors.id}-title`}
          label={subprocessors.label}
          title={subprocessors.title}
          intro={subprocessors.intro}
        />
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className={cn(CARD, 'p-6 sm:p-8')}>
            <p className={LABEL}>{subprocessors.platform.title}</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{subprocessors.platform.text}</p>
            <span className={cn('mt-4 inline-flex rounded-ctl border px-1.5 py-0.5 text-[11px] leading-4', STATUS_CLASSES.onRequest)}>
              {statusLabels.onRequest}
            </span>
          </article>
          <article className={cn(CARD, 'p-6 sm:p-8')}>
            <p className={LABEL}>{subprocessors.website.title}</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{subprocessors.website.text}</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {subprocessors.website.items.map((item) => (
                <li key={item.name} className="flex flex-col gap-0.5 py-2.5 text-sm sm:flex-row sm:justify-between sm:gap-6">
                  <span className="font-medium text-ink">{item.name}</span>
                  <span className="text-ink-muted sm:text-right">{item.purpose}</span>
                </li>
              ))}
            </ul>
            <TextLink {...subprocessors.website.source} className="mt-4 text-sm" />
          </article>
        </div>
      </EnterpriseSection>

      {/* AVV-Vorschau */}
      <EnterpriseSection id={avv.id} labelledBy={`${avv.id}-title`}>
        <SectionHeader id={`${avv.id}-title`} label={avv.label} title={avv.title} intro={avv.intro} />
        <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-box border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {avv.clauses.map((clause, index) => (
            <li key={clause} className="flex gap-3 bg-surface p-5 text-[0.9375rem] leading-snug text-ink">
              <span className="tabular-nums text-sm text-ink-muted">{String(index + 1).padStart(2, '0')}</span>
              {clause}
            </li>
          ))}
        </ol>
        <ButtonLink href={avv.cta.href} variant="secondary" className="mt-8">
          {avv.cta.label}
        </ButtonLink>
      </EnterpriseSection>

      {/* NDA & Kontakt */}
      <EnterpriseSection id={nda.id} tone="muted" labelledBy={`${nda.id}-title`}>
        <div className="grid grid-cols-1 gap-8 rounded-box bg-brand-deep p-7 text-white sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-slate-300">{nda.label}</p>
            <h2 id={`${nda.id}-title`} className="mt-3 text-2xl font-semibold tracking-tight text-balance">
              {nda.title}
            </h2>
            <p className="mt-4 flex gap-3 leading-relaxed text-slate-300">
              <Check {...ICON_PROPS} strokeWidth={2} className="mt-1 size-4 shrink-0 text-white" />
              {nda.text}
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <ButtonLink href={nda.cta.href} variant="inverse" className="whitespace-normal text-left">
              {nda.cta.label}
            </ButtonLink>
          </div>
        </div>
      </EnterpriseSection>
    </SitePage>
  );
}
