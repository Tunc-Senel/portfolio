import { Component, inject } from '@angular/core';

import { Header } from '../../layout/header/header';
import { LanguageService } from '../../services/language.service';

@Component({
  imports: [Header],
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
