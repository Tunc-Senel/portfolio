import { FormControl } from '@angular/forms';

/**
 * Controls of the contact form. All of them are non-nullable, so a reset
 * leads back to empty fields instead of null.
 */
export interface ContactFormControls {
  name: FormControl<string>;
  email: FormControl<string>;
  message: FormControl<string>;
  privacy: FormControl<boolean>;
}
