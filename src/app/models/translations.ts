/**
 * All texts of the page. Both language files implement this interface,
 * so a missing text stops the build instead of showing up as a gap.
 */
export interface Translations {
  navigation: NavigationTexts;
}

export interface NavigationTexts {
  whyMe: string;
  skills: string;
  projects: string;
  contact: string;
}
