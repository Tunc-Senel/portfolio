import { Component, inject } from '@angular/core';

import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
