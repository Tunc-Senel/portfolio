/**
 * One scroll movement that swings out at its target. Distance in pixels and
 * landing speed in pixels per millisecond are negative on the way up.
 */
export interface SpringMotion {
  distance: number;
  landingSpeed: number;
  travelMs: number;
}
