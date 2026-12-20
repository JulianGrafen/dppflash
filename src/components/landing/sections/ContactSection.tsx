import { FileLock2, Mail, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LandingContent } from '@/data/landing/types';
import { ICON_PROPS } from '../icons';
import { ANCHORS, CARD, CONTACT_CONFIG, FOCUS_RING, FORM, ROUTES, formatPhoneDisplay, formatPhoneHref } from '../tokens';
import { Button } from '../ui/Button';
import { FormField } from '../ui/FormField';
import { SectionHeader, EnterpriseSection } from '../ui/EnterpriseSection';

interface ContactSectionProps {
  contact: LandingContent['contact'];
  locale: LandingContent['locale'];
}

const LINK = cn('rounded-ctl font-medium text-brand underline-offset-4 hover:underline', FOCUS_RING);

export function ContactSection({ contact, locale }: ContactSectionProps) {
  const { fields, direct, privacy, title, more } = contact;

  const { email, phone } = CONTACT_CONFIG;
  const directChannels = [
    { Icon: Mail, label: direct.emailLabel, value: email, href: `mailto:${email}` },
    // Telefonzeile erscheint erst, wenn eine Geschäftsnummer konfiguriert ist (src/data/site.ts).
    ...(phone ? [{ Icon: Phone, label: direct.phoneLabel, value: formatPhoneDisplay(phone), href: formatPhoneHref(phone) }] : []),
  ];

  return (
    <EnterpriseSection id={ANCHORS.contact} labelledBy="contact-title">
      <SectionHeader id="contact-title" title={title} more={more} />

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8">
        <div>
          <form action={FORM.action} method="POST" className={cn(CARD, 'p-6 sm:p-8')}>
            <input type="hidden" name="_subject" value={contact.subject} />
            <input type="hidden" name="_next" value={FORM.redirect(locale)} />
            <input type="hidden" name="_template" value="table" />
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label={fields.name} name="name" autoComplete="name" required />
              <FormField
                label={fields.email}
                name="email"
                type="email"
                autoComplete="email"
                placeholder={fields.emailPlaceholder}
                required
              />
              <FormField
                label={fields.company}
                name="company"
                autoComplete="organization"
                required
                className="sm:col-span-2"
              />
              <FormField
                multiline
                label={fields.message}
                name="message"
                rows={4}
                placeholder={fields.messagePlaceholder}
                className="sm:col-span-2"
              />
            </div>

            <p className="mt-4 text-sm text-ink-muted">{contact.requiredHint}</p>

            <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                {privacy.before}
                <a href={ROUTES.privacy} className={LINK}>
                  {privacy.link}
                </a>
                {privacy.after}
              </p>
              <Button type="submit" size="lg" className="shrink-0">
                {contact.submit}
              </Button>
            </div>
          </form>
        </div>

        <aside aria-labelledby="direct-contact-title">
          <div className={cn(CARD, 'p-6 sm:p-8')}>
            <h3 id="direct-contact-title" className="text-lg font-semibold text-ink">
              {direct.title}
            </h3>
            <p className="mt-2 text-ink-muted">{direct.text}</p>
            <ul className="mt-6 space-y-4">
              {directChannels.map(({ Icon, label, value, href }) => (
                <li key={href} className="flex items-start gap-3">
                  <Icon {...ICON_PROPS} className="mt-0.5 size-5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm text-ink-muted">{label}</p>
                    <a href={href} className={LINK}>
                      {value}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-3 border-t border-line pt-6">
              <FileLock2 {...ICON_PROPS} className="mt-0.5 size-5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-semibold text-ink">{direct.ndaTitle}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{direct.ndaText}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </EnterpriseSection>
  );
}
