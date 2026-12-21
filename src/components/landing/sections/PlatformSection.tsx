import { FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import type { RoleTabsContent } from '@/data/roles';
import { ICON_PROPS } from '../icons';
import { ANCHORS, NUMERIC } from '../tokens';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';
import { RoleTabs } from './RoleTabs';

interface PlatformSectionProps {
  platform: LandingContent['platform'];
  roles: RoleTabsContent;
}

/**
 * So funktioniert es: drei Schritte als ruhige Karten mit je einem Beispiel-Tag, danach der Nutzen je Rolle.
 * Schritt 2 trägt die Sprungmarke „Lieferanten“ (Menüpunkt „Fehlende Daten bei Zulieferern anfordern“).
 */
export function PlatformSection({ platform, roles }: PlatformSectionProps) {
  const { label, title, more, steps, stepLabel } = platform;

  return (
    <EnterpriseSection id={ANCHORS.platform} labelledBy="platform-title">
      <SectionHeader id="platform-title" label={label} title={title} more={more} />

      <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-box border border-line bg-line md:mt-12 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            id={index === 1 ? ANCHORS.supplier : undefined}
            className="flex scroll-mt-24 flex-col bg-surface p-5 sm:p-8"
          >
            <span
              aria-hidden="true"
              className={cn(
                NUMERIC,
                'flex size-9 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white',
              )}
            >
              {index + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
              <span className="sr-only">
                {stepLabel} {index + 1}:{' '}
              </span>
              {step.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-ink-muted md:text-[0.9375rem] lg:flex-1">{step.text}</p>
            <p className="mt-5 inline-flex items-center gap-2 self-start rounded-ctl border border-line bg-surface-muted px-2.5 py-1.5 text-[13px] leading-5 text-ink">
              <FileText {...ICON_PROPS} className="size-4 shrink-0 text-ink-muted" />
              {step.example}
            </p>
          </li>
        ))}
      </ol>

      <RoleTabs content={roles} />
    </EnterpriseSection>
  );
}
