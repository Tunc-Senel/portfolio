import {
  computed,
  DOCUMENT,
  effect,
  inject,
  Service,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';

import { LANGUAGE_STORAGE_KEY, TRANSLATIONS } from '../constants/language-constants';
import { Language } from '../models/language';
import { Translations } from '../models/translations';

/**
 * Single place for the current language and its texts.
 * Templates read texts(), so they update without a reload.
 */
@Service()
export class LanguageService {
  private readonly document: Document = inject(DOCUMENT);

  private readonly currentLanguage: WritableSignal<Language> = signal<Language>(
    this.readStoredLanguage() ?? this.detectBrowserLanguage(),
  );

  readonly language: Signal<Language> = this.currentLanguage.asReadonly();

  readonly texts: Signal<Translations> = computed(
    (): Translations => TRANSLATIONS[this.currentLanguage()],
  );

  /**
   * Keeps the lang attribute in sync, so screen readers and the browser
   * translation use the right language.
   */
  constructor() {
    effect((): void => {
      this.document.documentElement.lang = this.currentLanguage();
    });
  }

  /**
   * Only a choice made by the user is stored. Without one, the browser
   * language decides again on the next visit.
   */
  setLanguage(language: Language): void {
    this.currentLanguage.set(language);
    this.storeLanguage(language);
  }

  /**
   * Returns null for missing or unknown values. Reading throws when the
   * browser blocks storage, which must not stop the app from starting.
   */
  private readStoredLanguage(): Language | null {
    try {
      const stored: string | null = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return stored === 'de' || stored === 'en' ? stored : null;
    } catch {
      return null;
    }
  }

  /**
   * Covers regional variants like de-AT. Every other language gets English.
   */
  private detectBrowserLanguage(): Language {
    return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en';
  }

  /**
   * With blocked storage the choice still applies until the next reload.
   */
  private storeLanguage(language: Language): void {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      return;
    }
  }
}
