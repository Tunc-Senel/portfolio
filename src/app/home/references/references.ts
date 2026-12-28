import { Component, computed, inject, Signal } from '@angular/core';

import { REFERENCES } from '../../constants/reference-constants';
import { Reference } from '../../models/reference';
import { ReferencesTexts } from '../../models/translations';
import { LanguageService } from '../../services/language.service';
import { ReferenceCard } from './reference-card/reference-card';

@Component({
  imports: [ReferenceCard],
  selector: 'app-references',
  styleUrl: './references.scss',
  templateUrl: './references.html',
})
export class References {
  private readonly languageService: LanguageService = inject(LanguageService);

  protected readonly references: readonly Reference[] = REFERENCES;

  protected readonly texts: Signal<ReferencesTexts> = computed(
    (): ReferencesTexts => this.languageService.texts().references,
  );
}
