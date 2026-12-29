/**
 * Request body for mail.php, which expects exactly these names.
 */
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

/**
 * Answer of mail.php.
 */
export interface MailResponse {
  success: boolean;
}

export type SendStatus = 'idle' | 'sending' | 'sent' | 'failed';
