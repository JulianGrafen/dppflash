import { cn } from '@/lib/utils';
import type { ResourceTeaser } from '@/data/landing/types';
import { CARD, LABEL, NUMERIC } from '../tokens';
import { ButtonLink } from './Button';
import { TextLink } from './TextLink';

/** Nüchterner B2B-Ressourcen-Block: Kategorie-Label, Titel, Kurztext, Outline-CTA und optionaler Textlink. */
export function ResourceCard({ resource, className }: { resource: ResourceTeaser; className?: string }) {
  const { label, title, text, cta, secondary } = resource;
  return (
    <aside aria-labelledby="resource-title" className={cn(CARD, 'flex flex-col p-6 sm:p-8', className)}>
      <p className={cn(LABEL, NUMERIC)}>{label}</p>
      <h3 id="resource-title" className="mt-3 text-xl font-semibold tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-ink-muted md:text-[0.9375rem]">{text}</p>
      <div className="mt-6 border-t border-line pt-6">
        <ButtonLink href={cta.href} variant="secondary" className="w-full sm:w-auto">
          {cta.label}
        </ButtonLink>
        {secondary && <TextLink {...secondary} className="mt-4 flex w-fit text-sm" />}
      </div>
    </aside>
  );
}
