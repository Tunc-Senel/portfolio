import { TypingLine } from '../models/typing-line';

/**
 * Lines of the "Why me" section in display order.
 */
export const TYPING_LINES: readonly TypingLine[] = ['location', 'remote', 'relocate'];

/**
 * Typed and deleted like the text of each line. The non-breaking space keeps
 * the dots next to the last word on small screens.
 */
export const TYPING_SUFFIX: string = '\u00A0...';

/**
 * Pause per typed character.
 */
export const TYPING_DELAY_MS: number = 80;

/**
 * Pause per deleted character. Shorter, because there is nothing new to read.
 */
export const DELETING_DELAY_MS: number = 40;

/**
 * Time to read a finished line.
 */
export const FULL_LINE_PAUSE_MS: number = 2000;

/**
 * Pause without text while the icon fades in or out. Slightly longer than
 * --duration-slow, so the next icon starts after the fade has ended.
 */
export const ICON_PAUSE_MS: number = 450;

/**
 * Matches when the user prefers less motion. The lines are static then.
 */
export const REDUCED_MOTION_QUERY: string = '(prefers-reduced-motion: reduce)';
