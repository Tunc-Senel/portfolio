import { SocialTexts } from './translations';

/**
 * The icon is the file name without color suffix, because every place uses
 * its own color variant.
 */
export interface SocialLink {
  icon: string;
  isExternal: boolean;
  textKey: keyof SocialTexts;
  url: string;
}
