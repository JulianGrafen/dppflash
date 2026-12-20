import { Check } from 'lucide-react';
import type { ArchitectureFlowContent } from '@/data/architecture';
import type { LandingContent } from '@/data/landing/types';
import { ICON_PROPS } from '../icons';
import { ANCHORS, CONTACT_CONFIG } from '../tokens';
import { ButtonLink } from '../ui/Button';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';
import { ArchitectureFlow } from './ArchitectureFlow';

interface StandardsSectionProps {
  standards: LandingContent['standards'];
  architecture: ArchitectureFlowContent;
}

/**
 * Standards & Datenhoheit: ein dunkles Panel – Aussage links, Zusagen rechts –,
 * darunter das Architektur-Diagramm mit Verweis auf das Trust- & Security-Center.
 * Die Normen selbst stehen bereits in der Trust-Leiste unter dem Hero.
 */
export function StandardsSection({ standards: { title, security }, architecture }: StandardsSectionProps) {
  const profileHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(security.ctaSubject)}`;

  return (
    <EnterpriseSection id={ANCHORS.standards} tone="muted" labelledBy="standards-title">
      <SectionHeader id="standards-title" title={title} />

      <div className="mt-12 grid grid-cols-1 gap-8 rounded-box bg-brand-deep p-7 text-white sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-5">
          <h3 className="text-2xl font-semibold tracking-tight text-balance">{security.title}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{security.text}</p>
          <ButtonLink href={profileHref} variant="inverse" className="mt-8 self-start whitespace-normal text-left">
            {security.cta}
          </ButtonLink>
        </div>
        <div className="lg:col-span-7">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {security.points.map((point) => (
              <li key={point} className="flex gap-3 py-3 text-[0.9375rem] leading-relaxed text-slate-200">
                <Check {...ICON_PROPS} strokeWidth={2} className="mt-1 size-4 shrink-0 text-white" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ArchitectureFlow id={ANCHORS.architecture} content={architecture} className="mt-12" />
    </EnterpriseSection>
  );
}
