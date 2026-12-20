import { DE } from '../i18n/de';
import { EN } from '../i18n/en';
import { Language, LanguageOption } from '../models/language';
import { Translations } from '../models/translations';

/**
 * Key in localStorage for the language the user picked.
 */
export const LANGUAGE_STORAGE_KEY: string = 'language';

/**
 * Texts per language. The record type forces an entry for every language.
 */
export const TRANSLATIONS: Record<Language, Translations> = {
  de: DE,
  en: EN,
};

/**
 * Options of the language switch in display order. The names stay in their
 * own language, so users find theirs even when the page shows the other one.
 */
export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'en', label: 'EN', name: 'English' },
];
