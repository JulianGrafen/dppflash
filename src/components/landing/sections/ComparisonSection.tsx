import type { LandingContent } from '@/data/landing/types';
import { ButtonLink } from '../ui/Button';
import { ComparisonTable } from '../ui/ComparisonTable';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';

interface ComparisonSectionProps {
  comparison: LandingContent['comparison'];
}

/** Einordnung: DPP-Flash im Vergleich zu manueller Pflege und Konzern-Suiten, mit handlungsorientiertem Abschluss. */
export function ComparisonSection({ comparison: { table, cta, ...intro } }: ComparisonSectionProps) {
  return (
    <EnterpriseSection labelledBy="comparison-title">
      <SectionHeader id="comparison-title" {...intro} />
      <ComparisonTable data={table} className="mt-12" />

      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <p className="text-[1.0625rem] font-medium text-ink text-balance">{cta.text}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
          <ButtonLink href={cta.secondary.href} variant="secondary">
            {cta.secondary.label}
          </ButtonLink>
          <ButtonLink href={cta.primary.href}>{cta.primary.label}</ButtonLink>
        </div>
      </div>
    </EnterpriseSection>
  );
}
