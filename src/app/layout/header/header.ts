import {
  afterNextRender,
  Component,
  DestroyRef,
  DOCUMENT,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { ACTIVE_SECTION_MARGIN, NAVIGATION_LINKS } from '../../constants/navigation-constants';
import { NavigationLink } from '../../models/navigation';
import { LanguageService } from '../../services/language.service';
import { LanguageSwitch } from '../../shared/language-switch/language-switch';
import { Logo } from '../../shared/logo/logo';

/**
 * Placed by each page instead of the app component, because on the home page
 * the bar sits below the hero and on the legal pages at the top.
 */
@Component({
  imports: [LanguageSwitch, Logo, RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly document: Document = inject(DOCUMENT);
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly links: readonly NavigationLink[] = NAVIGATION_LINKS;

  /**
   * Id of the section the user is reading. Null in the hero and on
   * the legal pages.
   */
  protected readonly activeSection: WritableSignal<string | null> = signal<string | null>(null);

  /**
   * Waits for the first render, because the sections come after the header.
   */
  constructor() {
    afterNextRender((): void => this.observeSections());
  }

  /**
   * The legal pages have no sections, so nothing is observed there.
   */
  private observeSections(): void {
    const observer: IntersectionObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]): void => entries.forEach(this.updateActiveSection),
      { rootMargin: ACTIVE_SECTION_MARGIN },
    );
    this.links.forEach((link: NavigationLink): void => {
      const section: HTMLElement | null = this.document.getElementById(link.fragment);
      if (section !== null) {
        observer.observe(section);
      }
    });
    this.destroyRef.onDestroy((): void => observer.disconnect());
  }

  /**
   * A section that leaves only clears the state if no other one has taken
   * over, because both changes can arrive in any order.
   */
  private readonly updateActiveSection = (entry: IntersectionObserverEntry): void => {
    if (entry.isIntersecting) {
      this.activeSection.set(entry.target.id);
    } else if (this.activeSection() === entry.target.id) {
      this.activeSection.set(null);
    }
  };
}
