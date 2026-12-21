import { NavigationTexts } from './translations';

/**
 * The text key is limited to existing navigation texts, so a typo stops
 * the build.
 */
export interface NavigationLink {
  fragment: string;
  textKey: keyof NavigationTexts;
}
