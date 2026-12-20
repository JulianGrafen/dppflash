import { de } from './de';
import { en } from './en';
import type { LandingContent, Locale } from './types';

const CONTENT: Record<Locale, LandingContent> = { de, en };

export const getLandingContent = (locale: Locale): LandingContent => CONTENT[locale];

export type { LandingContent, Locale } from './types';
