/**
 * All texts of the page. Both language files implement this interface,
 * so a missing text stops the build instead of showing up as a gap.
 */
export interface Translations {
  footer: FooterTexts;
  languageSwitch: LanguageSwitchTexts;
  legalNotice: LegalTexts;
  navigation: NavigationTexts;
  privacyPolicy: LegalTexts;
  social: SocialTexts;
}

export interface FooterTexts {
  label: string;
  legalNotice: string;
  privacyPolicy: string;
}

export interface LanguageSwitchTexts {
  label: string;
}

/**
 * Shared by legal notice and privacy policy, because both use one layout.
 */
export interface LegalTexts {
  title: string;
}

export interface NavigationTexts {
  label: string;
  whyMe: string;
  skills: string;
  projects: string;
  contact: string;
}

/**
 * Read out by screen readers, because the links only show an icon.
 */
export interface SocialTexts {
  email: string;
  github: string;
  linkedin: string;
}
