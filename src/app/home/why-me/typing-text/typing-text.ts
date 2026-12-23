import { Component, computed, inject, Signal } from '@angular/core';

import { TYPING_LINES } from '../../../constants/typing-constants';
import { TypingLine } from '../../../models/typing-line';
import { TypingTexts } from '../../../models/translations';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-typing-text',
  styleUrl: './typing-text.scss',
  templateUrl: './typing-text.html',
})
export class TypingText {
  private readonly languageService: LanguageService = inject(LanguageService);

  protected readonly line: TypingLine = TYPING_LINES[0];

  protected readonly texts: Signal<TypingTexts> = computed(
    (): TypingTexts => this.languageService.texts().whyMe.typing,
  );
}
