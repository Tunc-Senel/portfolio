import { ViewportScroller } from '@angular/common';
import { DOCUMENT, inject, Service } from '@angular/core';
import { Event, Router, Scroll } from '@angular/router';

import { filter } from 'rxjs';

import { OVERSHOOT_PROPERTY, SCROLL_CANCEL_EVENTS } from '../constants/scroll-constants';
import { REDUCED_MOTION_QUERY } from '../constants/typing-constants';
import { SpringMotion } from '../models/spring-motion';
import { createSpringMotion, getSpringOffset, isSpringMotionDone } from '../utils/spring-motion';

/**
 * Scrolls with a spring effect for every link with scroll="manual". The router
 * still changes the URL for these links, but leaves the scrolling to this
 * service. All other links keep the scrolling of the router.
 */
@Service()
export class ScrollService {
  private readonly document: Document = inject(DOCUMENT);
  private readonly router: Router = inject(Router);
  private readonly viewportScroller: ViewportScroller = inject(ViewportScroller);

  /**
   * Belongs to the running animation. Aborting it stops the animation and
   * removes its listeners.
   */
  private animation: AbortController = new AbortController();

  /**
   * The router ignores scroll-margin, so it gets the value as an offset.
   */
  constructor() {
    this.viewportScroller.setOffset((): [number, number] => [
      0,
      this.getScrollMargin(this.router.parseUrl(this.router.url).fragment),
    ]);
    this.router.events
      .pipe(filter((event: Event): event is Scroll => event instanceof Scroll))
      .subscribe((event: Scroll): void => this.onRouterScroll(event));
  }

  /**
   * A jump of the router also ends a running animation. Without an anchor the
   * link leads to the start of the page.
   */
  private onRouterScroll(event: Scroll): void {
    this.stop();
    if (event.scrollBehavior === 'manual') {
      this.scrollTo(this.getTarget(event.anchor));
      this.focusTarget(event.anchor);
    }
  }

  /**
   * The router does the same for its own jumps, so the tab key goes on at the
   * target. Without an anchor the whole page is the target. Firefox would go on
   * at the last clicked text inside the target instead, so the selection is
   * cleared first.
   */
  private focusTarget(anchor: string | null): void {
    const target: HTMLElement | null =
      this.findSection(anchor) ?? this.document.querySelector<HTMLElement>('main');
    this.document.getSelection()?.removeAllRanges();
    target?.focus({ preventScroll: true });
  }

  private scrollTo(target: number): void {
    const distance: number = target - window.scrollY;
    if (distance === 0 || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      this.moveTo(target);
    } else {
      this.animate(createSpringMotion(distance), target);
    }
  }

  /**
   * The time of the first frame is the start, so a late frame cannot skip the
   * beginning of the movement.
   */
  private animate(motion: SpringMotion, target: number): void {
    const signal: AbortSignal = this.startAnimation();
    const start: number = target - motion.distance;
    let startTime: number | null = null;
    const step = (time: number): void => {
      startTime ??= time;
      if (signal.aborted) return;
      if (isSpringMotionDone(motion, time - startTime)) return this.finish(target);
      this.moveTo(start + getSpringOffset(motion, time - startTime));
      window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }

  private startAnimation(): AbortSignal {
    this.animation = new AbortController();
    const signal: AbortSignal = this.animation.signal;
    SCROLL_CANCEL_EVENTS.forEach((name: string): void =>
      window.addEventListener(name, (): void => this.stop(), { passive: true, signal }),
    );
    return signal;
  }

  private finish(target: number): void {
    this.moveTo(target);
    this.stop();
  }

  private stop(): void {
    this.animation.abort();
    this.document.documentElement.style.removeProperty(OVERSHOOT_PROPERTY);
  }

  /**
   * A browser cannot scroll above the start of the page. The missing part
   * goes to app.scss, which moves the whole page down by it.
   */
  private moveTo(position: number): void {
    const overshoot: number = Math.max(0, -position);
    this.document.documentElement.style.setProperty(OVERSHOOT_PROPERTY, `${overshoot}px`);
    window.scrollTo({ behavior: 'instant', top: Math.max(0, position) });
  }

  /**
   * Limited to the end of the page, which may come before the section.
   */
  private getTarget(anchor: string | null): number {
    const section: HTMLElement | null = this.findSection(anchor);
    if (section === null) return 0;
    const root: HTMLElement = this.document.documentElement;
    const top: number = section.getBoundingClientRect().top + window.scrollY;
    return Math.min(top - this.getScrollMargin(anchor), root.scrollHeight - root.clientHeight);
  }

  private getScrollMargin(anchor: string | null): number {
    const section: HTMLElement | null = this.findSection(anchor);
    return section === null ? 0 : parseFloat(getComputedStyle(section).scrollMarginBlockStart);
  }

  private findSection(anchor: string | null): HTMLElement | null {
    return anchor === null ? null : this.document.getElementById(anchor);
  }
}
