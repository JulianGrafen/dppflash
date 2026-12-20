import type { LandingContent, Locale } from '@/data/landing/types';
import { ANCHORS } from '../tokens';
import { Accordion } from '../ui/Accordion';
import { FaqAssistant } from '../ui/FaqAssistant';
import { SectionHeader, EnterpriseSection } from '../ui/EnterpriseSection';
import { ResourceCard } from '../ui/ResourceCard';

interface FaqSectionProps {
  faq: LandingContent['faq'];
  locale: Locale;
}

/** Statische Antworten links; rechts KI-Assistent und Arbeitshilfe (Anhang XIII). */
export function FaqSection({ faq: { items, title, more, resource }, locale }: FaqSectionProps) {
  return (
    <EnterpriseSection id={ANCHORS.faq} tone="muted" labelledBy="faq-title">
      <SectionHeader id="faq-title" title={title} more={more} />
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <Accordion items={items} className="lg:col-span-7" />
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5">
          <FaqAssistant locale={locale} />
          <ResourceCard resource={resource} />
        </div>
      </div>
    </EnterpriseSection>
  );
}
