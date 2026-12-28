import { Component, computed, inject, input, InputSignal, Signal } from '@angular/core';

import { Reference } from '../../../models/reference';
import { ReferencesTexts } from '../../../models/translations';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-reference-card',
  styleUrl: './reference-card.scss',
  templateUrl: './reference-card.html',
})
export class ReferenceCard {
  private readonly languageService: LanguageService = inject(LanguageService);

  readonly reference: InputSignal<Reference> = input.required<Reference>();

  protected readonly texts: Signal<ReferencesTexts> = computed(
    (): ReferencesTexts => this.languageService.texts().references,
  );
}
