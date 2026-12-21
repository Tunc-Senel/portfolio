import { Component, inject } from '@angular/core';

import { Header } from '../../layout/header/header';
import { LanguageService } from '../../services/language.service';

@Component({
  imports: [Header],
  selector: 'app-legal-notice',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
