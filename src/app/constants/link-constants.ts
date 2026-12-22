import { SocialLink } from '../models/social-link';

/**
 * Shown on the page and used for all mailto links.
 */
export const EMAIL_ADDRESS: string = '[PLATZHALTER: E-Mail]';

const GITHUB_LINK: SocialLink = {
  icon: 'github',
  isExternal: true,
  textKey: 'github',
  url: 'https://github.com/Tunc-Senel',
};

const EMAIL_LINK: SocialLink = {
  icon: 'mail',
  isExternal: false,
  textKey: 'email',
  url: `mailto:${EMAIL_ADDRESS}`,
};

const LINKEDIN_LINK: SocialLink = {
  icon: 'linkedin',
  isExternal: true,
  textKey: 'linkedin',
  url: 'https://www.linkedin.com/in/[PLATZHALTER: LinkedIn-Name]',
};

/**
 * Social links in the order of the footer. External links open in a new tab.
 */
export const SOCIAL_LINKS: readonly SocialLink[] = [GITHUB_LINK, EMAIL_LINK, LINKEDIN_LINK];

/**
 * The design shows the same links in the hero with the email first.
 */
export const HERO_SOCIAL_LINKS: readonly SocialLink[] = [EMAIL_LINK, GITHUB_LINK, LINKEDIN_LINK];
