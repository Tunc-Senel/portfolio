import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LanguageService } from '../../services/language.service';
import { TypingText } from './typing-text/typing-text';

@Component({
  imports: [RouterLink, TypingText],
  selector: 'app-why-me',
  styleUrl: './why-me.scss',
  templateUrl: './why-me.html',
})
export class WhyMe {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
