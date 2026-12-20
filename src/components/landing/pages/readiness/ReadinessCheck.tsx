'use client';

// Readiness-Check im neuen Design. Fragen, Punktwerte und Texte stammen unverändert aus
// scripts/scan-data.js und scripts/scan-messages.js (eine Quelle für alte und neue Seite).
import { useRef, useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DIMENSIONS, QUESTIONS, getMaxPointsPerDimension } from '../../../../../scripts/scan-data.js';
import { SCAN_DE } from '../../../../../scripts/scan-messages.js';
import { ICON_PROPS } from '../../icons';
import { ANCHORS, CARD, FOCUS_RING, ROUTES, homeAnchor } from '../../tokens';
import { Button, ButtonLink } from '../../ui/Button';

type Dimension = (typeof DIMENSIONS)[number];
type Option = (typeof QUESTIONS)[number]['options'][number] & { tag?: string };

const t = (key: string) => (SCAN_DE as Record<string, string>)[key] ?? key;
const TOTAL = QUESTIONS.length;
const MAX = getMaxPointsPerDimension() as Record<Dimension, number>;
/** Jeder der vier Bereiche zählt maximal 25 Punkte – Summe 100. */
const PER_DIMENSION = 25;

function evaluate(answers: (string | null)[]) {
  const raw = Object.fromEntries(DIMENSIONS.map((dim) => [dim, 0])) as Record<Dimension, number>;
  QUESTIONS.forEach((question, index) => {
    const option = question.options.find((o) => o.id === answers[index]) as Option | undefined;
    if (!option) return;
    for (const dim of DIMENSIONS) raw[dim] += (option.points as Partial<Record<Dimension, number>>)[dim] ?? 0;
  });

  const scores = Object.fromEntries(
    DIMENSIONS.map((dim) => [dim, Math.round((raw[dim] / (MAX[dim] || 1)) * PER_DIMENSION)]),
  ) as Record<Dimension, number>;
  const total = DIMENSIONS.reduce((sum, dim) => sum + scores[dim], 0);

  const productIndex = QUESTIONS.findIndex((q) => q.id === 'product');
  const productTag =
    (QUESTIONS[productIndex]?.options.find((o) => o.id === answers[productIndex]) as Option | undefined)?.tag ?? 'other';

  const regulation =
    productTag === 'battery'
      ? { reg: 'scan.result.reg.battery', deadline: 'scan.result.deadline.battery' }
      : ['textile', 'electronics', 'furniture'].includes(productTag)
        ? { reg: 'scan.result.reg.esprSector', deadline: 'scan.result.deadline.esprSector' }
        : { reg: 'scan.result.reg.espr', deadline: 'scan.result.deadline.espr' };

  const band = total >= 70 ? 'high' : total >= 40 ? 'mid' : 'low';

  const sorted = [...DIMENSIONS].sort((a, b) => scores[a] - scores[b]);
  const stepKeys: Record<Dimension, string> = {
    awareness: productTag === 'battery' ? 'scan.step.awarenessBattery' : 'scan.step.awareness',
    productData: 'scan.step.productData',
    supplierEvidence: 'scan.step.supplier',
    governance: 'scan.step.governance',
  } as Record<Dimension, string>;
  const steps = [stepKeys[sorted[0]]];
  if (sorted[1] && scores[sorted[1]] < 18) steps.push(stepKeys[sorted[1]]);
  steps.push(productTag === 'battery' && !steps.includes('scan.step.awarenessBattery') ? 'scan.step.batteryPilot' : 'scan.step.demo');

  return { total, scores, regulation, band, steps: steps.slice(0, 3) };
}

const BAND_STYLES = {
  low: 'text-amber-700',
  mid: 'text-brand',
  high: 'text-emerald-700',
} as const;

export function ReadinessCheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() => Array(TOTAL).fill(null));
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const choose = (optionId: string) => {
    const next = [...answers];
    next[step] = optionId;
    setAnswers(next);
    if (step < TOTAL - 1) setStep(step + 1);
    else setDone(true);
  };

  const restart = () => {
    setAnswers(Array(TOTAL).fill(null));
    setStep(0);
    setDone(false);
    rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (done) {
    const result = evaluate(answers);
    return (
      <div ref={rootRef} className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <section aria-labelledby="ergebnis" className={cn(CARD, 'p-6 sm:p-8 lg:col-span-5')}>
          <h2 id="ergebnis" className="text-sm font-medium uppercase tracking-[0.08em] text-ink-muted">
            {t('scan.result.title')}
          </h2>
          <p className="mt-4 flex items-baseline gap-2">
            <span className={cn('text-7xl font-medium tracking-tight tabular-nums', BAND_STYLES[result.band as keyof typeof BAND_STYLES])}>
              {result.total}
            </span>
            <span className="text-lg text-ink-muted">/ 100</span>
          </p>
          <p className="mt-2 text-lg text-ink">{t(`scan.result.band.${result.band}`)}</p>

          <h3 className="mt-8 text-sm font-semibold text-ink">{t('scan.result.dimensions')}</h3>
          <dl className="mt-4 space-y-4">
            {DIMENSIONS.map((dim) => (
              <div key={dim}>
                <div className="flex justify-between text-sm">
                  <dt className="text-ink-muted">{t(`scan.dim.${dim}`)}</dt>
                  <dd className="tabular-nums text-ink">
                    {result.scores[dim]} / {PER_DIMENSION}
                  </dd>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-1.5 overflow-hidden rounded-ctl bg-surface-muted">
                  <div className="h-full rounded-ctl bg-brand" style={{ width: `${(result.scores[dim] / PER_DIMENSION) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </section>

        <div className="space-y-4 lg:col-span-7">
          <section aria-labelledby="frist" className={cn(CARD, 'p-6 sm:p-8')}>
            <h2 id="frist" className="text-sm font-medium uppercase tracking-[0.08em] text-ink-muted">
              {t('scan.result.deadlineTitle')}
            </h2>
            <p className="mt-4 text-xl font-medium text-ink">{t(result.regulation.reg)}</p>
            <p className="mt-2 leading-relaxed text-ink-muted">{t(result.regulation.deadline)}</p>
          </section>

          <section aria-labelledby="schritte" className={cn(CARD, 'p-6 sm:p-8')}>
            <h2 id="schritte" className="text-sm font-medium uppercase tracking-[0.08em] text-ink-muted">
              {t('scan.result.nextSteps')}
            </h2>
            <ol className="mt-4 space-y-3">
              {result.steps.map((key, index) => (
                <li key={key} className="flex gap-4">
                  <span className="text-sm font-semibold tabular-nums text-brand">{String(index + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed text-ink">{t(key)}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={homeAnchor(ANCHORS.contact)}>Demo anfragen</ButtonLink>
              <ButtonLink href={ROUTES.interactiveDemo} variant="secondary">
                {t('scan.result.ctaDemo')}
              </ButtonLink>
              <ButtonLink href={ROUTES.pricing} variant="secondary">
                {t('scan.result.ctaPricing')}
              </ButtonLink>
            </div>
          </section>

          <Button variant="secondary" onClick={restart}>
            <RotateCcw {...ICON_PROPS} className="size-4" />
            {t('scan.restart')}
          </Button>
        </div>
      </div>
    );
  }

  const question = QUESTIONS[step];
  const hint = t(question.hintKey);

  return (
    <div ref={rootRef} className={cn(CARD, 'mx-auto max-w-3xl p-6 sm:p-10')}>
      <div className="flex items-center justify-between text-sm text-ink-muted">
        <span className="font-medium uppercase tracking-[0.08em] text-brand">{t(question.sectionKey)}</span>
        <span className="tabular-nums">
          Frage {step + 1} von {TOTAL}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={TOTAL}
        aria-valuenow={step + 1}
        aria-label="Fortschritt"
        className="mt-3 h-1 overflow-hidden rounded-ctl bg-surface-muted"
      >
        <div className="h-full rounded-ctl bg-brand transition-[width] duration-300" style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
      </div>

      <fieldset className="mt-8">
        <legend className="text-2xl font-medium tracking-tight text-ink text-balance">{t(question.titleKey)}</legend>
        {hint.trim() && <p className="mt-2 text-ink-muted">{hint}</p>}

        <div className="mt-6 grid grid-cols-1 gap-3">
          {question.options.map((option, index) => {
            const selected = answers[step] === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => choose(option.id)}
                className={cn(
                  'flex items-start gap-4 rounded-box border p-4 text-left transition-colors',
                  selected ? 'border-brand bg-surface-muted' : 'border-line hover:border-brand/40 hover:bg-surface-muted',
                  FOCUS_RING,
                )}
              >
                <span
                  aria-hidden="true"
                  className="flex size-7 shrink-0 items-center justify-center rounded-ctl border border-line bg-surface text-xs font-semibold text-ink-muted"
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span>
                  <span className="block font-medium text-ink">{t(option.titleKey)}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted">{t(option.subKey)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
        <button
          type="button"
          onClick={() => setStep(step - 1)}
          disabled={step === 0}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-ctl text-sm font-medium text-ink-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-40',
            FOCUS_RING,
          )}
        >
          <ArrowLeft {...ICON_PROPS} className="size-4" />
          Zurück
        </button>
        <p className="text-sm text-ink-muted">{t('scan.pickHint')}</p>
      </div>
    </div>
  );
}
