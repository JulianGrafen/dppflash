import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { FOCUS_RING } from '../tokens';

const CONTROL =
  'mt-2 block w-full rounded-ctl border border-line-strong bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-slate-500 hover:border-ink-muted';

interface BaseProps {
  label: string;
  className?: string;
}

type FormFieldProps = BaseProps &
  (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

/** Beschriftetes Formularfeld; Pflichtfelder werden sichtbar und für Screenreader gekennzeichnet. */
export function FormField({ label, className, ...props }: FormFieldProps) {
  const controlClass = cn(CONTROL, FOCUS_RING);

  return (
    <label className={cn('block', className)}>
      <span className="text-sm font-medium text-ink">
        {label}
        {props.required && (
          <span aria-hidden="true" className="text-ink-muted">
            {' '}*
          </span>
        )}
      </span>
      {props.multiline ? (
        <textarea {...omitMultiline(props)} className={controlClass} />
      ) : (
        <input {...omitMultiline(props)} className={controlClass} />
      )}
    </label>
  );
}

function omitMultiline<T extends { multiline?: boolean }>({ multiline: _multiline, ...rest }: T) {
  return rest;
}
