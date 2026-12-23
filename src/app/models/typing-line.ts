import { TypingTexts } from './translations';

/**
 * Key of the text and file name of the icon at the same time. The prefix is
 * not a line of its own, it stands in front of each one.
 */
export type TypingLine = Exclude<keyof TypingTexts, 'prefix'>;
