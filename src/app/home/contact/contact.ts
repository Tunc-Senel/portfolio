import { Component, computed, inject, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EMAIL_ADDRESS } from '../../constants/link-constants';
import { ContactTexts } from '../../models/translations';
import { LanguageService } from '../../services/language.service';
import { ContactForm } from './contact-form/contact-form';

@Component({
  imports: [ContactForm, RouterLink],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly languageService: LanguageService = inject(LanguageService);

  protected readonly email: string = EMAIL_ADDRESS;

  protected readonly texts: Signal<ContactTexts> = computed(
    (): ContactTexts => this.languageService.texts().contact,
  );
}
