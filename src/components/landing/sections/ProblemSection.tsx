import type { ProblemSectionContent } from '@/data/problem';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';

/**
 * Warum handeln: Pflicht und eigentliches Problem in drei kurzen Karten, dann Überleitung zur Lösung.
 * Graue Fläche; die obere Linie stellt die Kennzahlen-Leiste.
 */
export function ProblemSection({ content }: { content: ProblemSectionContent }) {
  const { label, title, cards, transition } = content;

  return (
    <EnterpriseSection tone="muted" labelledBy="problem-title" className="border-t-0">
      <SectionHeader id="problem-title" label={label} title={title} />

      <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-box border border-line bg-line md:mt-12 lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title} className="flex flex-col bg-surface p-5 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight text-ink text-balance">{card.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-ink-muted md:text-[0.9375rem]">{card.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-3xl text-[1.0625rem] font-semibold leading-relaxed text-brand text-balance">
        {transition}
      </p>
    </EnterpriseSection>
  );
}
