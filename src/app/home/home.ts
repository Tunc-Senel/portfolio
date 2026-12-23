import { Component, inject } from '@angular/core';

import { Header } from '../layout/header/header';
import { LanguageService } from '../services/language.service';
import { Hero } from './hero/hero';
import { WhyMe } from './why-me/why-me';

@Component({
  imports: [Header, Hero, WhyMe],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
