import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { LanguageService } from './services/language.service';
import { LanguageSwitch } from './shared/language-switch/language-switch';

@Component({
  imports: [LanguageSwitch, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
