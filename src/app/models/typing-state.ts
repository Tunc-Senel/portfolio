/**
 * One moment of the typing effect. The length counts the visible characters
 * instead of storing them, so the effect continues after a language change.
 */
export interface TypingState {
  lineIndex: number;
  visibleLength: number;
  isDeleting: boolean;
}
