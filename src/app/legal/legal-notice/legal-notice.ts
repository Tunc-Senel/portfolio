import { Component, inject } from '@angular/core';

import { LanguageService } from '../../services/language.service';
import { LegalPage } from '../legal-page/legal-page';

@Component({
  imports: [LegalPage],
  selector: 'app-legal-notice',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
