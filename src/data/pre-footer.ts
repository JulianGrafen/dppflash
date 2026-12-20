// Ruhiger CTA-Streifen direkt über dem Footer.
import type { Locale } from './landing/types';
import { ANCHORS, ROUTES, homeAnchor } from './site';

export interface PreFooterCtaContent {
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}

export const PRE_FOOTER_CTA: Record<Locale, PreFooterCtaContent> = {
  de: {
    title: 'Bereiten Sie Ihr Batterie-Portfolio auf den 18. Februar 2027 vor.',
    text: 'Ohne ERP-Projekt direkt aus bestehenden Dokumenten starten.',
    primary: { label: 'Demo anfragen', href: homeAnchor(ANCHORS.contact) },
    secondary: { label: 'Live-Musterpass öffnen', href: ROUTES.samplePass },
  },
  en: {
    title: 'Prepare your battery portfolio for 18 February 2027.',
    text: 'Start directly from your existing documents – no ERP project required.',
    primary: { label: 'Request a demo', href: homeAnchor(ANCHORS.contact, 'en') },
    secondary: { label: 'Open live sample passport', href: ROUTES.samplePass },
  },
  fr: {
    title: 'Préparez votre gamme de batteries pour le 18 février 2027.',
    text: 'Démarrez directement à partir de vos documents existants – sans projet ERP.',
    primary: { label: 'Demander une démo', href: homeAnchor(ANCHORS.contact, 'fr') },
    secondary: { label: 'Ouvrir l’exemple de passeport', href: ROUTES.samplePass },
  },
};
