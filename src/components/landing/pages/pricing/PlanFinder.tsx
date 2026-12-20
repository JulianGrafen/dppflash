'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { CARD } from '../../tokens';
import { PLANS, formatInt } from './data';

const MAX = 1200;

/** Kontingent-Rechner: Anzahl benötigter Pässe → kleinster passender Plan. */
export function PlanFinder() {
  const [passes, setPasses] = useState(240);
  const inputId = useId();
  const match = PLANS.find((plan) => plan.included >= passes);

  return (
    <div className={cn(CARD, 'p-6 sm:p-8')}>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={inputId} className="font-medium text-ink">
          Benötigte Pässe
        </label>
        <output htmlFor={inputId} className="text-3xl font-medium tracking-tight text-ink tabular-nums">
          {passes >= MAX ? `${formatInt(MAX)}+` : formatInt(passes)}
        </output>
      </div>
      <input
        id={inputId}
        type="range"
        min={1}
        max={MAX}
        step={1}
        value={passes}
        onChange={(event) => setPasses(Number(event.target.value))}
        className="mt-5 w-full accent-brand"
      />

      <table className="mt-8 w-full text-left text-sm">
        <caption className="sr-only">Pläne und enthaltene Pässe</caption>
        <thead className="text-ink-muted">
          <tr className="border-b border-line">
            <th scope="col" className="pb-3 font-medium">Plan</th>
            <th scope="col" className="pb-3 text-right font-medium">Inklusive</th>
            <th scope="col" className="pb-3 text-right font-medium">Monatlich</th>
          </tr>
        </thead>
        <tbody>
          {PLANS.map((plan) => {
            const active = match?.id === plan.id;
            return (
              <tr key={plan.id} className={cn('border-b border-line', active && 'bg-surface-muted')}>
                <th scope="row" className={cn('py-3 pl-2 font-medium', active ? 'text-brand' : 'text-ink')}>
                  {plan.name}
                  {active && <span className="ml-2 text-xs font-semibold uppercase tracking-wide">· passend</span>}
                </th>
                <td className="py-3 text-right tabular-nums text-ink-muted">{formatInt(plan.included)}</td>
                <td className="py-3 pr-2 text-right tabular-nums text-ink">{plan.monthly} €</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p aria-live="polite" className="mt-5 text-sm leading-relaxed text-ink-muted">
        {match
          ? `${match.name} deckt ${formatInt(passes)} Pässe ab – ${match.monthly} € pro Monat, pauschal, ohne Gebühr pro Pass.`
          : 'Für mehr als 1.000 Pässe empfehlen wir Enterprise mit individuellem Angebot.'}
      </p>
    </div>
  );
}
