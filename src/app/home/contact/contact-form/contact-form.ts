import { Component, computed, inject, Signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { EMAIL_DOMAIN_PATTERN, NOT_BLANK_PATTERN } from '../../../constants/contact-constants';
import { ContactFormControls } from '../../../models/contact-form-controls';
import { ContactFormTexts } from '../../../models/translations';
import { LanguageService } from '../../../services/language.service';
import { ContactField } from './contact-field/contact-field';

/**
 * Contact form. A field counts as touched only after it was left, and entering
 * it again resets that. So errors and check marks never change while typing.
 */
@Component({
  imports: [ContactField, ReactiveFormsModule, RouterLink],
  selector: 'app-contact-form',
  styleUrl: './contact-form.scss',
  templateUrl: './contact-form.html',
})
export class ContactForm {
  private readonly languageService: LanguageService = inject(LanguageService);

  protected readonly texts: Signal<ContactFormTexts> = computed(
    (): ContactFormTexts => this.languageService.texts().contact.form,
  );

  protected readonly form: FormGroup<ContactFormControls> = new FormGroup<ContactFormControls>({
    name: this.createTextControl(),
    email: this.createTextControl(Validators.email, Validators.pattern(EMAIL_DOMAIN_PATTERN)),
    message: this.createTextControl(),
    privacy: new FormControl<boolean>(false, {
      nonNullable: true,
      validators: Validators.requiredTrue,
    }),
  });

  protected isValid(control: AbstractControl): boolean {
    return control.touched && control.valid;
  }

  protected hasError(control: AbstractControl): boolean {
    return control.touched && control.invalid;
  }

  /**
   * An empty email needs another message than one with a typing error.
   */
  protected getEmailError(): string {
    const isEmpty: boolean = this.form.controls.email.value.trim() === '';
    return isEmpty ? this.texts().errors.email : this.texts().errors.emailInvalid;
  }

  private createTextControl(...validators: ValidatorFn[]): FormControl<string> {
    return new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(NOT_BLANK_PATTERN), ...validators],
    });
  }
}
