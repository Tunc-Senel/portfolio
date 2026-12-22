import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { HERO_SOCIAL_LINKS } from '../../constants/link-constants';
import { SocialLink } from '../../models/social-link';
import { LanguageService } from '../../services/language.service';
import { Logo } from '../../shared/logo/logo';
import { HeroPhoto } from './hero-photo/hero-photo';

@Component({
  imports: [HeroPhoto, Logo, RouterLink],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly socialLinks: readonly SocialLink[] = HERO_SOCIAL_LINKS;
}
