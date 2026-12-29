import {
  Component,
  computed,
  ElementRef,
  inject,
  Signal,
  signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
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
import { ContactMessage, SendStatus } from '../../../models/contact-message';
import { ContactFormTexts } from '../../../models/translations';
import { ContactService } from '../../../services/contact.service';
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
  private readonly contactService: ContactService = inject(ContactService);
  private readonly languageService: LanguageService = inject(LanguageService);

  private readonly statusMessage: Signal<ElementRef<HTMLElement>> =
    viewChild.required<ElementRef<HTMLElement>>('statusMessage');

  protected readonly status: WritableSignal<SendStatus> = signal<SendStatus>('idle');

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

  /**
   * The button stays focusable while sending, so keyboard users keep their
   * place. This check prevents a second message instead.
   */
  protected async send(): Promise<void> {
    if (this.form.invalid || this.status() === 'sending') return;
    this.status.set('sending');
    const isSent: boolean = await this.contactService.send(this.toMessage());
    this.status.set(isSent ? 'sent' : 'failed');
    this.statusMessage().nativeElement.focus();
    if (isSent) {
      this.form.reset();
    }
  }

  /**
   * Hides the result of the last message once the user continues with the form.
   */
  protected clearResult(): void {
    if (this.status() !== 'sending') {
      this.status.set('idle');
    }
  }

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

  private toMessage(): ContactMessage {
    const { name, email, message } = this.form.getRawValue();
    return { name: name.trim(), email: email.trim(), message: message.trim() };
  }

  private createTextControl(...validators: ValidatorFn[]): FormControl<string> {
    return new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(NOT_BLANK_PATTERN), ...validators],
    });
  }
}
