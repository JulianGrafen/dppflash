import { cn } from '@/lib/utils';
import type { PreFooterCtaContent } from '@/data/pre-footer';
import { CONTAINER } from '../tokens';
import { ButtonLink } from '../ui/Button';

/** Schmaler CTA-Streifen direkt über dem Footer: Aussage links, zwei Handlungen rechts. */
export function PreFooterCta({ content }: { content: PreFooterCtaContent }) {
  return (
    <section aria-labelledby="pre-footer-title" className="border-y border-line bg-surface-muted">
      <div className={cn(CONTAINER, 'flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12')}>
        <div className="min-w-0">
          <h2 id="pre-footer-title" className="text-xl font-semibold tracking-[-0.02em] text-ink text-balance sm:text-2xl">
            {content.title}
          </h2>
          <p className="mt-1.5 text-base text-ink-muted md:text-[0.9375rem]">{content.text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href={content.primary.href} size="lg">
            {content.primary.label}
          </ButtonLink>
          <ButtonLink href={content.secondary.href} variant="secondary" size="lg">
            {content.secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
