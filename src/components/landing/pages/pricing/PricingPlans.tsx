'use client';

import { useId, useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_PROPS } from '../../icons';
import { ANCHORS, CARD, FOCUS_RING, homeAnchor } from '../../tokens';
import { ButtonLink } from '../../ui/Button';
import { ENTERPRISE, PLANS, PRICE_NOTE, formatInt, priceFor } from './data';

/** Plankarten mit Umschalter monatlich/jährlich. Einzige Client-Logik: der Abrechnungsmodus. */
export function PricingPlans() {
  const [annual, setAnnual] = useState(false);
  const contact = homeAnchor(ANCHORS.contact);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-muted">{PRICE_NOTE}</p>
        <BillingToggle annual={annual} onChange={setAnnual} />
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan) => (
          <li
            key={plan.id}
            className={cn(
              CARD,
              'relative flex flex-col p-6',
              plan.recommended && 'border-brand shadow-[0_0_0_1px_var(--color-brand)]',
            )}
          >
            {plan.recommended && (
              <p className="absolute -top-3 left-6 rounded-ctl bg-brand px-2.5 py-0.5 text-xs font-semibold text-white">
                Häufig gewählt
              </p>
            )}
            <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
            <p className="mt-1 min-h-[3rem] text-sm leading-relaxed text-ink-muted">{plan.audience}</p>

            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-medium tracking-tight text-ink tabular-nums">
                {priceFor(plan.monthly, annual)} €
              </span>
              <span className="text-sm text-ink-muted">/ Monat</span>
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              {annual ? 'bei jährlicher Abrechnung' : 'bei monatlicher Abrechnung'}
            </p>
            <p className="mt-4 rounded-ctl bg-surface-muted px-3 py-2 text-sm font-medium text-ink">
              {formatInt(plan.included)} Pässe inklusive
            </p>

            <ButtonLink
              href={contact}
              variant={plan.recommended ? 'primary' : 'secondary'}
              className="mt-6 w-full"
            >
              Pilot starten
            </ButtonLink>

            <div className="mt-6 border-t border-line pt-5">
              {plan.basis && <p className="text-sm font-medium text-ink">{plan.basis}</p>}
              <ul className="mt-3 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <Check {...ICON_PROPS} className="mt-0.5 size-4 shrink-0 text-brand" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <div className={cn(CARD, 'mt-4 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between')}>
        <div className="max-w-3xl">
          <h3 className="text-lg font-semibold text-ink">{ENTERPRISE.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{ENTERPRISE.text}</p>
        </div>
        <ButtonLink href={contact} variant="secondary" className="shrink-0">
          Gespräch vereinbaren
        </ButtonLink>
      </div>
    </div>
  );
}

function BillingToggle({ annual, onChange }: { annual: boolean; onChange: (annual: boolean) => void }) {
  const labelId = useId();
  const options = [
    { value: false, label: 'Monatlich' },
    { value: true, label: 'Jährlich −20 %' },
  ];

  return (
    <div className="flex items-center gap-3">
      <span id={labelId} className="text-sm text-ink-muted">
        Abrechnung
      </span>
      <div role="group" aria-labelledby={labelId} className="inline-flex rounded-ctl border border-line bg-surface p-1">
        {options.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={annual === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-ctl px-3 py-1.5 text-sm font-medium transition-colors',
              annual === option.value ? 'bg-brand text-white' : 'text-ink-muted hover:text-ink',
              FOCUS_RING,
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
