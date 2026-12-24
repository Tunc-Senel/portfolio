import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SKILLS } from '../../constants/skill-constants';
import { Skill } from '../../models/skill';
import { LanguageService } from '../../services/language.service';
import { CurrentlyLearning } from './currently-learning/currently-learning';

@Component({
  imports: [CurrentlyLearning, RouterLink],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly skills: readonly Skill[] = SKILLS;
}
