import { Component, inject } from '@angular/core';

import { Header } from '../layout/header/header';
import { LanguageService } from '../services/language.service';

@Component({
  imports: [Header],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly languageService: LanguageService = inject(LanguageService);
}
