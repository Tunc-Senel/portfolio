import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LOGO_ICONS } from '../../constants/logo-constants';
import { LogoVariant } from '../../models/logo';

@Component({
  imports: [RouterLink],
  selector: 'app-logo',
  styleUrl: './logo.scss',
  templateUrl: './logo.html',
})
export class Logo {
  readonly variant: InputSignal<LogoVariant> = input<LogoVariant>('dark');

  protected readonly icon: Signal<string> = computed((): string => LOGO_ICONS[this.variant()]);
}
