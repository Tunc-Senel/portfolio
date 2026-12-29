/**
 * At least one visible character, so a field with only spaces stays invalid.
 */
export const NOT_BLANK_PATTERN: RegExp = /\S/;

/**
 * Requires a dot in the domain. The email validator of Angular also accepts
 * "name@example", but mail.php rejects it.
 */
export const EMAIL_DOMAIN_PATTERN: RegExp = /@[^@]+\.[^@.]{2,}$/;
