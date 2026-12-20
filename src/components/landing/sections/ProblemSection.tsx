import type { ProblemSectionContent } from '@/data/problem';
import { LABEL } from '../tokens';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';

/**
 * Ausgangslage: Problem aus Sicht des Einkaufs in drei Karten, dann Überleitung zur Lösung.
 * Graue Fläche mit 1px-Hairlines oben und unten; die obere Linie stellt die Kennzahlen-Leiste,
 * die untere die folgende Sektion – so entsteht keine doppelte Linie.
 */
export function ProblemSection({ content }: { content: ProblemSectionContent }) {
  const { label, title, intro, cards, transition } = content;

  return (
    <EnterpriseSection tone="muted" labelledBy="problem-title" className="border-t-0">
      <SectionHeader id="problem-title" label={label} title={title} intro={intro} />

      <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title} className="flex flex-col bg-surface p-6 sm:p-8">
            <p className={LABEL}>{card.category}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink text-balance">{card.title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{card.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-3xl text-[1.0625rem] font-semibold leading-relaxed text-brand text-balance">
        {transition}
      </p>
    </EnterpriseSection>
  );
}
