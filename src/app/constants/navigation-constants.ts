import { NavigationLink } from '../models/navigation';

/**
 * Links to the sections of the home page in display order. Each fragment
 * must match the id of its section.
 */
export const NAVIGATION_LINKS: readonly NavigationLink[] = [
  { fragment: 'why-me', textKey: 'whyMe' },
  { fragment: 'skills', textKey: 'skills' },
  { fragment: 'projects', textKey: 'projects' },
  { fragment: 'contact', textKey: 'contact' },
];

/**
 * Shrinks the observed area to a line at a quarter of the screen height, so
 * only one section is active at a time. The line sits below the sticky header,
 * so a short section is active too after a click on its link.
 */
export const ACTIVE_SECTION_MARGIN: string = '-25% 0px -75%';

/**
 * Pause without a scroll event after which a jump to a section counts as
 * finished. Longer than the gap between two events of a smooth scroll.
 */
export const SCROLL_SETTLE_MS: number = 150;
