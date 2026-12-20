'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Locale } from '@/data/landing/types';
import { ICON_PROPS } from '../icons';
import { CARD, FOCUS_RING, LABEL } from '../tokens';

/** Cloudflare-Worker (workers/faq-chat); erlaubt per CORS nur dppflash.de. */
const WORKER_URL = process.env.NEXT_PUBLIC_FAQ_API_URL ?? 'https://dppflash-faq-chat.kontakt-e16.workers.dev';

/** Lokal läuft die Anfrage über den Dev-Proxy in next.config.mjs, sonst blockiert CORS. */
function apiUrl() {
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' ? '/api/faq-chat' : WORKER_URL;
}

/** Das Modell liefert gelegentlich Markdown-Hervorhebungen; die Karte zeigt reinen Text. */
function plainText(answer: string) {
  return answer.replace(/\*\*(.+?)\*\*/g, '$1').replace(/__(.+?)__/g, '$1').trim();
}
const CONTACT = 'kontakt@dppflash.de';

const COPY = {
  de: {
    title: 'Fragen Sie den DPP-Flash Assistenten',
    intro: 'Antworten zu DPP-Flash, ESPR, Preisen und Ablauf.',
    placeholder: 'Ihre Frage …',
    send: 'Frage senden',
    thinking: 'Einen Moment …',
    error: `Technischer Fehler. Bitte später erneut versuchen oder an ${CONTACT} schreiben.`,
    rateLimit: `Zu viele Anfragen. Bitte später erneut versuchen oder an ${CONTACT} schreiben.`,
    disclaimer: 'Basiert auf öffentlichen Website-Inhalten. Keine Rechtsberatung.',
    suggestions: ['Was kostet DPP-Flash?', 'Was ist ein Digitaler Produktpass?', 'Wie funktioniert die KI-Extraktion?'],
  },
  en: {
    title: 'Ask the DPP-Flash assistant',
    intro: 'Answers on DPP-Flash, ESPR, pricing and process.',
    placeholder: 'Your question …',
    send: 'Send question',
    thinking: 'One moment …',
    error: `Technical error. Please try again later or email ${CONTACT}.`,
    rateLimit: `Too many requests. Please try again later or email ${CONTACT}.`,
    disclaimer: 'Based on public website content. Not legal advice.',
    suggestions: ['What is a digital product passport?', 'How does AI extraction work?'],
  },
  fr: {
    title: 'Interrogez l’assistant DPP-Flash',
    intro: 'Réponses sur DPP-Flash, l’ESPR, les tarifs et le déroulement.',
    placeholder: 'Votre question …',
    send: 'Envoyer la question',
    thinking: 'Un instant …',
    error: `Erreur technique. Veuillez réessayer plus tard ou écrire à ${CONTACT}.`,
    rateLimit: `Trop de demandes. Veuillez réessayer plus tard ou écrire à ${CONTACT}.`,
    disclaimer: 'Basé sur le contenu public du site. Ne constitue pas un conseil juridique.',
    suggestions: ['Qu’est-ce qu’un passeport numérique de produit ?', 'Comment fonctionne l’extraction IA ?'],
  },
} satisfies Record<Locale, unknown>;

interface Exchange {
  question: string;
  answer?: string;
  failed?: boolean;
}

export function FaqAssistant({ locale, className }: { locale: Locale; className?: string }) {
  const t = COPY[locale];
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [question, setQuestion] = useState('');
  const [exchange, setExchange] = useState<Exchange | null>(null);
  const [pending, setPending] = useState(false);

  async function ask(raw: string) {
    const q = raw.trim().slice(0, 500);
    if (!q || pending) return;
    setPending(true);
    setExchange({ question: q });
    setQuestion('');
    try {
      const res = await fetch(apiUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, lang: locale }),
      });
      const data = (await res.json().catch(() => ({}))) as { answer?: string; error?: string };
      if (!res.ok || !data.answer) {
        setExchange({ question: q, answer: data.error === 'rate_limit' ? t.rateLimit : t.error, failed: true });
      } else {
        setExchange({ question: q, answer: plainText(data.answer) });
      }
    } catch {
      setExchange({ question: q, answer: t.error, failed: true });
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void ask(question);
  }

  return (
    <div className={cn(CARD, 'flex flex-col p-6', className)}>
      <div className="flex items-center gap-2">
        <Sparkles {...ICON_PROPS} className="size-4 text-brand" />
        <p className={LABEL}>KI-Assistent</p>
      </div>
      <h3 className="mt-3 text-lg font-semibold text-ink">{t.title}</h3>
      <p className="mt-1 text-sm text-ink-muted">{t.intro}</p>

      <div aria-live="polite" className="mt-5 min-h-[3rem]">
        {exchange ? (
          <div className="space-y-3 text-sm">
            <p className="font-medium text-ink">{exchange.question}</p>
            <p className={cn('leading-relaxed', exchange.failed ? 'text-amber-800' : 'text-ink-muted')}>
              {exchange.answer ?? <span className="animate-pulse">{t.thinking}</span>}
            </p>
          </div>
        ) : (
          <ul className="space-y-1.5">
            {t.suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => void ask(s)}
                  className={cn('rounded-ctl text-left text-sm text-brand hover:text-brand-hover', FOCUS_RING)}
                >
                  {s} →
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form onSubmit={onSubmit} className="mt-5 flex items-center gap-2 rounded-ctl border border-line-strong bg-surface p-1.5 focus-within:border-brand">
        <label htmlFor={inputId} className="sr-only">
          {t.placeholder}
        </label>
        <input
          ref={inputRef}
          id={inputId}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={500}
          placeholder={t.placeholder}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending || !question.trim()}
          aria-label={t.send}
          className={cn(
            'grid size-8 shrink-0 place-items-center rounded-ctl bg-brand text-white transition-opacity disabled:opacity-40',
            FOCUS_RING,
          )}
        >
          <ArrowUp {...ICON_PROPS} className="size-4" />
        </button>
      </form>
      <p className="mt-3 text-[11px] text-ink-muted">{t.disclaimer}</p>
    </div>
  );
}
