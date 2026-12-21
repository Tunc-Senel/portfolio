import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SOCIAL_LINKS } from '../../constants/link-constants';
import { SocialLink } from '../../models/social-link';
import { LanguageService } from '../../services/language.service';
import { Logo } from '../../shared/logo/logo';

@Component({
  imports: [Logo, RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly socialLinks: readonly SocialLink[] = SOCIAL_LINKS;
  protected readonly year: number = new Date().getFullYear();
}
