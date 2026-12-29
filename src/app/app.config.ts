import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { ScrollService } from './services/scroll.service';

/**
 * Without the scrolling options, a new page would open at the old scroll
 * position and links to a section of the home page would not scroll.
 * The scroll service only listens to the router, so no component injects it.
 * The initializer creates it before the first navigation.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideAppInitializer((): void => {
      inject(ScrollService);
    }),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
  ],
};
