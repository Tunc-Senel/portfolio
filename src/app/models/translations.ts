/**
 * All texts of the page. Both language files implement this interface,
 * so a missing text stops the build instead of showing up as a gap.
 */
export interface Translations {
  languageSwitch: LanguageSwitchTexts;
  navigation: NavigationTexts;
}

export interface LanguageSwitchTexts {
  label: string;
}

export interface NavigationTexts {
  whyMe: string;
  skills: string;
  projects: string;
  contact: string;
}
