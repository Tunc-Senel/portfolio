import { Component, inject, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EMAIL_ADDRESS } from '../../constants/link-constants';
import { Header } from '../../layout/header/header';
import { LegalTexts } from '../../models/translations';
import { LanguageService } from '../../services/language.service';

/**
 * Shared layout of legal notice and privacy policy.
 */
@Component({
  imports: [Header, RouterLink],
  selector: 'app-legal-page',
  styleUrl: './legal-page.scss',
  templateUrl: './legal-page.html',
})
export class LegalPage {
  protected readonly languageService: LanguageService = inject(LanguageService);

  readonly texts: InputSignal<LegalTexts> = input.required<LegalTexts>();

  protected readonly email: string = EMAIL_ADDRESS;
}
