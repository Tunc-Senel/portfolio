import { SocialLink } from '../models/social-link';

/**
 * Shown on the page and used for all mailto links.
 */
export const EMAIL_ADDRESS: string = '[PLATZHALTER: E-Mail]';

/**
 * Social links in the order of the footer. External links open in a new tab.
 */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { icon: 'github', isExternal: true, textKey: 'github', url: 'https://github.com/Tunc-Senel' },
  { icon: 'mail', isExternal: false, textKey: 'email', url: `mailto:${EMAIL_ADDRESS}` },
  {
    icon: 'linkedin',
    isExternal: true,
    textKey: 'linkedin',
    url: 'https://www.linkedin.com/in/[PLATZHALTER: LinkedIn-Name]',
  },
];
