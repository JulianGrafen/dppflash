import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { CARD, DISPLAY } from '../tokens';
import { EnterpriseSection } from '../ui/EnterpriseSection';

interface CtaBandProps {
  id?: string;
  title: string;
  text: string;
  actions: ReactNode;
  tone?: 'default' | 'muted';
}

/** Ruhiger Abschluss einer Unterseite: Hairline-Kasten mit einer klaren Handlung, ohne Dekoration. */
export function CtaBand({ id = 'abschluss', title, text, actions, tone = 'default' }: CtaBandProps) {
  return (
    <EnterpriseSection tone={tone} labelledBy={id}>
      <div className={cn(CARD, 'grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center')}>
        <div className="lg:col-span-7">
          <h2 id={id} className={cn('text-2xl sm:text-3xl', DISPLAY)}>
            {title}
          </h2>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-muted">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">{actions}</div>
      </div>
    </EnterpriseSection>
  );
}
