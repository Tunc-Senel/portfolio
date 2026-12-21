import { Component, inject } from '@angular/core';

import { LanguageService } from '../../services/language.service';
import { LegalPage } from '../legal-page/legal-page';

@Component({
  imports: [LegalPage],
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
