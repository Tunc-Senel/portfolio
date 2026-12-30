import { Component, DestroyRef, inject, signal, WritableSignal } from '@angular/core';

import { MOBILE_LAYOUT_QUERY } from '../constants/layout-constants';
import { Header } from '../layout/header/header';
import { Contact } from './contact/contact';
import { Hero } from './hero/hero';
import { Projects } from './projects/projects';
import { References } from './references/references';
import { Skills } from './skills/skills';
import { WhyMe } from './why-me/why-me';

/**
 * On large screens the menu bar sits below the hero, on small ones above it as
 * in home-mobile.jpg. The template changes its place instead of the CSS, so the
 * tab key and screen readers follow the visible order.
 */
@Component({
  imports: [Contact, Header, Hero, Projects, References, Skills, WhyMe],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  private readonly mobileLayout: MediaQueryList = window.matchMedia(MOBILE_LAYOUT_QUERY);

  protected readonly isMobile: WritableSignal<boolean> = signal<boolean>(this.mobileLayout.matches);

  /**
   * Moves the bar when the window crosses the breakpoint, for example when a
   * tablet is turned.
   */
  constructor() {
    const update = (event: MediaQueryListEvent): void => this.isMobile.set(event.matches);
    this.mobileLayout.addEventListener('change', update);
    inject(DestroyRef).onDestroy((): void =>
      this.mobileLayout.removeEventListener('change', update),
    );
  }
}
