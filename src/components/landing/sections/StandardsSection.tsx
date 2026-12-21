import { Check } from 'lucide-react';
import type { LandingContent } from '@/data/landing/types';
import { ICON_PROPS } from '../icons';
import { ANCHORS, CONTACT_CONFIG, LABEL } from '../tokens';
import { ButtonLink } from '../ui/Button';
import { EnterpriseSection } from '../ui/EnterpriseSection';
import { TextLink } from '../ui/TextLink';

interface StandardsSectionProps {
  standards: LandingContent['standards'];
}

/**
 * Datenhoheit: ein dunkles Panel – Aussage links, drei klare Zusagen rechts.
 * Normen, Hosting und Architektur stehen ausführlich im Trust- & Security-Center (Link darunter).
 */
export function StandardsSection({ standards }: StandardsSectionProps) {
  const { label, title, text, points, cta, ctaSubject, more } = standards;
  const profileHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(ctaSubject)}`;

  return (
    <EnterpriseSection id={ANCHORS.standards} tone="muted" labelledBy="standards-title">
      <div className="grid grid-cols-1 gap-8 rounded-box bg-brand-deep p-6 text-white sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-5">
          <p className={`${LABEL} text-slate-300`}>{label}</p>
          <h2 id="standards-title" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">{text}</p>
          <ButtonLink href={profileHref} variant="inverse" className="mt-8 self-start whitespace-normal text-left">
            {cta}
          </ButtonLink>
        </div>
        <div className="lg:col-span-7 lg:self-center">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {points.map((point) => {
              const [lead, ...rest] = point.split(': ');
              return (
                <li key={point} className="flex gap-3 py-4 text-base leading-relaxed text-slate-200">
                  <Check {...ICON_PROPS} strokeWidth={2} className="mt-1 size-5 shrink-0 text-white" />
                  <span>
                    {rest.length > 0 ? (
                      <>
                        <strong className="font-semibold text-white">{lead}:</strong> {rest.join(': ')}
                      </>
                    ) : (
                      point
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <TextLink {...more} className="mt-6" />
    </EnterpriseSection>
  );
}
