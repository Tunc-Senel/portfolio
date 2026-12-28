export type ReferenceKey = 'first' | 'second' | 'third';

/**
 * Feedback from a colleague. The text key leads to the translated quote, name
 * and project are the same in every language.
 */
export interface Reference {
  linkedinUrl: string;
  name: string;
  project: string;
  textKey: ReferenceKey;
}
