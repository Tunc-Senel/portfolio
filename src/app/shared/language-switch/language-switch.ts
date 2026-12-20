import { Component, inject } from '@angular/core';

import { LANGUAGE_OPTIONS } from '../../constants/language-constants';
import { LanguageOption } from '../../models/language';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-language-switch',
  styleUrl: './language-switch.scss',
  templateUrl: './language-switch.html',
})
export class LanguageSwitch {
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly options: readonly LanguageOption[] = LANGUAGE_OPTIONS;
}
