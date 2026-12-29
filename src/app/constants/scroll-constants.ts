/**
 * Travel time of the shortest and the longest way. The time grows with the
 * distance, so a short way does not feel slow and a long one not rushed.
 */
export const MIN_TRAVEL_MS: number = 400;
export const MAX_TRAVEL_MS: number = 700;

/**
 * Additional travel time per pixel of distance.
 */
export const TRAVEL_MS_PER_PIXEL: number = 0.08;

/**
 * Speed in pixels per millisecond at which the page reaches the target. It
 * sets the size of the overshoot: about 24 pixels past the target and 6 back.
 */
export const LANDING_SPEED: number = 0.46;

/**
 * Speed of the swing in radians per millisecond: half a swing takes 300ms.
 */
export const SWING_FREQUENCY: number = Math.PI / 300;

/**
 * Damping per millisecond. Each half swing keeps a quarter of the last one.
 */
export const SWING_DAMPING: number = Math.log(4) / 300;

/**
 * After this time the swing is smaller than half a pixel.
 */
export const SWING_MS: number = 1000;

/**
 * Carries the overshoot above the start of the page to app.scss.
 */
export const OVERSHOOT_PROPERTY: string = '--scroll-overshoot';

/**
 * Input of the user that stops a running animation, so the page never fights
 * against the wheel, a finger, a key or the back button.
 */
export const SCROLL_CANCEL_EVENTS: readonly string[] = [
  'keydown',
  'pointerdown',
  'popstate',
  'touchstart',
  'wheel',
];
