/**
 * At least one visible character, so a field with only spaces stays invalid.
 */
export const NOT_BLANK_PATTERN: RegExp = /\S/;

/**
 * Requires a dot in the domain. The email validator of Angular also accepts
 * "name@example", but mail.php rejects it.
 */
export const EMAIL_DOMAIN_PATTERN: RegExp = /@[^@]+\.[^@.]{2,}$/;

/**
 * Relative to the base href. The file lies in public, so the build copies it
 * next to index.html.
 */
export const MAIL_URL: string = 'mail.php';

/**
 * After this time without an answer, sending counts as failed.
 */
export const MAIL_TIMEOUT_MS: number = 15000;
