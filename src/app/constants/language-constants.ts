import { DE } from '../i18n/de';
import { EN } from '../i18n/en';
import { Language } from '../models/language';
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
