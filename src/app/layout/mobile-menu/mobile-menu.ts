import {
  Component,
  ElementRef,
  inject,
  Signal,
  signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { NAVIGATION_LINKS } from '../../constants/navigation-constants';
import { NavigationLink } from '../../models/navigation';
import { LanguageService } from '../../services/language.service';
import { LanguageSwitch } from '../../shared/language-switch/language-switch';

/**
 * Replaces the links and the language switch of the menu bar on small
 * screens. The escape key closes the overlay like the X does.
 */
@Component({
  host: { '(document:keydown.escape)': 'closeWithEscape()' },
  imports: [LanguageSwitch, RouterLink],
  selector: 'app-mobile-menu',
  styleUrl: './mobile-menu.scss',
  templateUrl: './mobile-menu.html',
})
export class MobileMenu {
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly links: readonly NavigationLink[] = NAVIGATION_LINKS;

  private readonly toggleButton: Signal<ElementRef<HTMLButtonElement>> =
    viewChild.required<ElementRef<HTMLButtonElement>>('toggleButton');

  protected readonly isOpen: WritableSignal<boolean> = signal<boolean>(false);

  protected toggle(): void {
    this.isOpen.update((isOpen: boolean): boolean => !isOpen);
  }

  /**
   * Also called after a click on a link, so the page scrolls to the section
   * without the overlay in front.
   */
  protected close(): void {
    this.isOpen.set(false);
  }

  /**
   * The focused link disappears with the overlay. Without a new place for the
   * focus, the tab key would go on somewhere else on the page.
   */
  protected closeWithEscape(): void {
    if (this.isOpen()) {
      this.close();
      this.toggleButton().nativeElement.focus();
    }
  }
}
