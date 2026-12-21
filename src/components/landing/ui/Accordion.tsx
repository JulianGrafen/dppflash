import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '../icons';
import { FOCUS_RING } from '../tokens';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

/**
 * Ruhiges Accordion auf Basis von <details>/<summary>:
 * ohne JavaScript bedienbar, tastaturzugänglich und von Screenreadern korrekt angekündigt.
 */
export function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cn('divide-y divide-line border-y border-line', className)}>
      {items.map(({ question, answer }) => (
        <details key={question} className="group">
          <summary
            className={cn(
              'flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-base font-medium text-ink hover:text-brand [&::-webkit-details-marker]:hidden',
              FOCUS_RING,
            )}
          >
            <span>{question}</span>
            <ChevronDown
              {...ICON_PROPS}
              className="mt-0.5 size-5 shrink-0 text-ink-muted transition-transform duration-150 group-open:rotate-180"
            />
          </summary>
          <p className="max-w-3xl pb-6 text-base leading-relaxed text-ink-muted sm:pr-10">{answer}</p>
        </details>
      ))}
    </div>
  );
}
