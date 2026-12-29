import { Component, input, InputSignal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

/**
 * One text field of the contact form with label, error and check mark. The
 * form decides when the error or the check mark is shown.
 */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact-field',
  styleUrl: './contact-field.scss',
  templateUrl: './contact-field.html',
})
export class ContactField {
  readonly control: InputSignal<FormControl<string>> = input.required<FormControl<string>>();

  readonly fieldId: InputSignal<string> = input.required<string>();

  readonly label: InputSignal<string> = input.required<string>();

  /**
   * Takes the place of the label. Null as long as there is no error to show.
   */
  readonly error: InputSignal<string | null> = input.required<string | null>();

  readonly isValid: InputSignal<boolean> = input.required<boolean>();

  readonly type: InputSignal<'text' | 'email' | 'multiline'> = input<
    'text' | 'email' | 'multiline'
  >('text');

  readonly autocomplete: InputSignal<string> = input<string>('off');
}
