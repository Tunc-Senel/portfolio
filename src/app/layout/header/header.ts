import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Event, Router, RouterLink, Scroll } from '@angular/router';

import { filter } from 'rxjs';

import {
  ACTIVE_SECTION_MARGIN,
  NAVIGATION_LINKS,
  SCROLL_SETTLE_MS,
} from '../../constants/navigation-constants';
import { NavigationLink } from '../../models/navigation';
import { LanguageService } from '../../services/language.service';
import { LanguageSwitch } from '../../shared/language-switch/language-switch';
import { Logo } from '../../shared/logo/logo';
import { MobileMenu } from '../mobile-menu/mobile-menu';

/**
 * Placed by each page instead of the app component, because on the home page
 * the bar sits below the hero and on the legal pages at the top.
 */
@Component({
  host: { '(window:scroll)': 'onScroll()' },
  imports: [LanguageSwitch, Logo, MobileMenu, RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly document: Document = inject(DOCUMENT);
  private readonly router: Router = inject(Router);
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly links: readonly NavigationLink[] = NAVIGATION_LINKS;

  /**
   * Section the router jumped to. Stays set until the user scrolls on.
   */
  private readonly targetSection: WritableSignal<string | null> = signal<string | null>(null);

  /**
   * Section at the observed line of the screen.
   */
  private readonly visibleSection: WritableSignal<string | null> = signal<string | null>(null);

  /**
   * Null in the hero and on the legal pages. The target comes first, because
   * a section at the end of the page may never reach the observed line.
   */
  protected readonly activeSection: Signal<string | null> = computed(
    (): string | null => this.targetSection() ?? this.visibleSection(),
  );

  /**
   * Runs while the page still scrolls to the target, null afterwards.
   */
  private settleTimer: number | null = null;

  /**
   * Waits for the first render, because the sections come after the header.
   * The scroll event of the router also covers links from another page, a
   * reload and a second click on the same link.
   */
  constructor() {
    afterNextRender((): void => this.observeSections());
    this.router.events
      .pipe(
        filter((event: Event): event is Scroll => event instanceof Scroll),
        takeUntilDestroyed(),
      )
      .subscribe((event: Scroll): void => this.setTargetSection(event));
    this.destroyRef.onDestroy((): void => this.clearSettleTimer());
  }

  /**
   * Scroll events of the jump itself only extend the wait. Any later one
   * comes from the user, so the visible section takes over again.
   */
  protected onScroll(): void {
    if (this.settleTimer !== null) {
      this.waitForScrollEnd();
    } else {
      this.targetSection.set(null);
    }
  }

  /**
   * Going back in the browser restores the old position instead of jumping
   * to the section, so there is no target then.
   */
  private setTargetSection(event: Scroll): void {
    this.targetSection.set(event.position === null ? event.anchor : null);
    this.waitForScrollEnd();
  }

  private waitForScrollEnd(): void {
    this.clearSettleTimer();
    this.settleTimer = window.setTimeout((): void => {
      this.settleTimer = null;
    }, SCROLL_SETTLE_MS);
  }

  private clearSettleTimer(): void {
    if (this.settleTimer !== null) {
      window.clearTimeout(this.settleTimer);
      this.settleTimer = null;
    }
  }

  /**
   * The legal pages have no sections, so nothing is observed there.
   */
  private observeSections(): void {
    const observer: IntersectionObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]): void => entries.forEach(this.updateVisibleSection),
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
  private readonly updateVisibleSection = (entry: IntersectionObserverEntry): void => {
    if (entry.isIntersecting) {
      this.visibleSection.set(entry.target.id);
    } else if (this.visibleSection() === entry.target.id) {
      this.visibleSection.set(null);
    }
  };
}
