import { LogoVariant } from '../models/logo';

/**
 * Icon per variant. The record type forces an icon for every variant.
 */
export const LOGO_ICONS: Record<LogoVariant, string> = {
  dark: 'ui-icons/logo-dark.png',
  light: 'ui-icons/logo.png',
};
