import {
  LANDING_SPEED,
  MAX_TRAVEL_MS,
  MIN_TRAVEL_MS,
  SWING_DAMPING,
  SWING_FREQUENCY,
  SWING_MS,
  TRAVEL_MS_PER_PIXEL,
} from '../constants/scroll-constants';
import { SpringMotion } from '../models/spring-motion';

/**
 * On a very short way the landing speed is lower, so the overshoot never gets
 * larger than the way itself.
 */
export function createSpringMotion(distance: number): SpringMotion {
  const length: number = Math.abs(distance);
  const travelMs: number = Math.min(MIN_TRAVEL_MS + length * TRAVEL_MS_PER_PIXEL, MAX_TRAVEL_MS);
  const landingSpeed: number = Math.sign(distance) * Math.min(LANDING_SPEED, length / travelMs);
  return { distance, landingSpeed, travelMs };
}

export function isSpringMotionDone(motion: SpringMotion, elapsedMs: number): boolean {
  return elapsedMs >= motion.travelMs + SWING_MS;
}

/**
 * Way covered since the start in pixels, including the overshoot.
 */
export function getSpringOffset(motion: SpringMotion, elapsedMs: number): number {
  return elapsedMs < motion.travelMs
    ? getTravelOffset(motion, elapsedMs / motion.travelMs)
    : motion.distance + getSwingOffset(motion, elapsedMs - motion.travelMs);
}

/**
 * Starts from rest and arrives with exactly the speed and the braking force
 * the swing begins with. That makes the change between both invisible. The
 * three factors are the only solution of these conditions for a curve of the
 * fifth degree.
 */
function getTravelOffset(motion: SpringMotion, progress: number): number {
  const speed: number = (motion.landingSpeed * motion.travelMs) / motion.distance;
  const braking: number = -2 * SWING_DAMPING * motion.travelMs * speed;
  const cubic: number = 10 - 4 * speed + braking / 2;
  const quartic: number = -15 + 7 * speed - braking;
  const quintic: number = 6 - 3 * speed + braking / 2;
  return motion.distance * progress ** 3 * (cubic + quartic * progress + quintic * progress ** 2);
}

/**
 * Damped swing around the target.
 */
function getSwingOffset(motion: SpringMotion, elapsedMs: number): number {
  const amplitude: number = motion.landingSpeed / SWING_FREQUENCY;
  return amplitude * Math.exp(-SWING_DAMPING * elapsedMs) * Math.sin(SWING_FREQUENCY * elapsedMs);
}
