import { Service } from '@angular/core';

import { MAIL_TIMEOUT_MS, MAIL_URL } from '../constants/contact-constants';
import { ContactMessage, MailResponse } from '../models/contact-message';

/**
 * Sends the contact form to the mail script. PHP does not run under ng serve,
 * so sending only works on the server.
 */
@Service()
export class ContactService {
  /**
   * Returns false for every kind of failure, because the user gets the same
   * message for all of them. The body is checked too, because a server without
   * the script may answer with the home page and status 200.
   */
  async send(message: ContactMessage): Promise<boolean> {
    try {
      const response: Response = await fetch(MAIL_URL, {
        body: JSON.stringify(message),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
        signal: AbortSignal.timeout(MAIL_TIMEOUT_MS),
      });
      const result: MailResponse = (await response.json()) as MailResponse;
      return response.ok && result.success === true;
    } catch {
      return false;
    }
  }
}
