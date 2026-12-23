import {
  Component,
  computed,
  DOCUMENT,
  effect,
  EffectCleanupRegisterFn,
  inject,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';

import {
  DELETING_DELAY_MS,
  FULL_LINE_PAUSE_MS,
  ICON_PAUSE_MS,
  REDUCED_MOTION_QUERY,
  TYPING_DELAY_MS,
  TYPING_LINES,
  TYPING_SUFFIX,
} from '../../../constants/typing-constants';
import { TypingLine } from '../../../models/typing-line';
import { TypingState } from '../../../models/typing-state';
import { TypingTexts } from '../../../models/translations';
import { LanguageService } from '../../../services/language.service';

/**
 * Types and deletes one line after the other in an endless loop. All lines
 * are also in the page as a list, for screen readers and as the static
 * version for users who prefer less motion.
 */
@Component({
  selector: 'app-typing-text',
  styleUrl: './typing-text.scss',
  templateUrl: './typing-text.html',
})
export class TypingText {
  private readonly window: Window | null = inject(DOCUMENT).defaultView;
  private readonly languageService: LanguageService = inject(LanguageService);

  protected readonly suffix: string = TYPING_SUFFIX;

  protected readonly lines: readonly TypingLine[] = TYPING_LINES;

  protected readonly isAnimated: boolean =
    this.window?.matchMedia(REDUCED_MOTION_QUERY).matches === false;

  private readonly state: WritableSignal<TypingState> = signal<TypingState>({
    lineIndex: 0,
    visibleLength: 0,
    isDeleting: false,
  });

  protected readonly texts: Signal<TypingTexts> = computed(
    (): TypingTexts => this.languageService.texts().whyMe.typing,
  );

  protected readonly currentLine: Signal<TypingLine> = computed(
    (): TypingLine => this.lines[this.state().lineIndex],
  );

  private readonly currentText: Signal<string> = computed(
    (): string => this.texts()[this.currentLine()],
  );

  private readonly fullText: Signal<string> = computed(
    (): string => this.currentText() + TYPING_SUFFIX,
  );

  protected readonly typedText: Signal<string> = computed((): string =>
    this.currentText().slice(0, this.state().visibleLength),
  );

  /**
   * Separate from the text, because the dots have their own color.
   */
  protected readonly typedSuffix: Signal<string> = computed((): string =>
    TYPING_SUFFIX.slice(0, Math.max(0, this.state().visibleLength - this.currentText().length)),
  );

  /**
   * Stays in the page invisibly, so a word that needs a second line is there
   * from its first character on instead of jumping while it is typed.
   */
  protected readonly remainingText: Signal<string> = computed((): string =>
    this.fullText().slice(this.state().visibleLength),
  );

  protected readonly isIconVisible: Signal<boolean> = computed(
    (): boolean => !this.state().isDeleting || this.state().visibleLength > 0,
  );

  /**
   * Every new state starts the timer for the next one. The cleanup also stops
   * the loop when the user leaves the page.
   */
  constructor() {
    effect((onCleanup: EffectCleanupRegisterFn): void => {
      if (this.isAnimated) {
        const timer: number = window.setTimeout(
          (): void => this.state.update(this.toNextState),
          this.toDelay(this.state()),
        );
        onCleanup((): void => window.clearTimeout(timer));
      }
    });
  }

  private toDelay(state: TypingState): number {
    if (state.visibleLength === 0) {
      return ICON_PAUSE_MS;
    }
    if (state.isDeleting) {
      return DELETING_DELAY_MS;
    }
    return this.isLineComplete(state) ? FULL_LINE_PAUSE_MS : TYPING_DELAY_MS;
  }

  private readonly toNextState = (state: TypingState): TypingState => {
    if (state.isDeleting) {
      return state.visibleLength === 0 ? this.toNextLine(state) : this.deleteCharacter(state);
    }
    if (this.isLineComplete(state)) {
      return { ...state, isDeleting: true };
    }
    return { ...state, visibleLength: state.visibleLength + 1 };
  };

  /**
   * After a change to a shorter language the length can exceed the text.
   */
  private deleteCharacter(state: TypingState): TypingState {
    const shownLength: number = Math.min(state.visibleLength, this.fullText().length);
    return { ...state, visibleLength: shownLength - 1 };
  }

  private toNextLine(state: TypingState): TypingState {
    return {
      lineIndex: (state.lineIndex + 1) % this.lines.length,
      visibleLength: 0,
      isDeleting: false,
    };
  }

  private isLineComplete(state: TypingState): boolean {
    return state.visibleLength >= this.fullText().length;
  }
}
