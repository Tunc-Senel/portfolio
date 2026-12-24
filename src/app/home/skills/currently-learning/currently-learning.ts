import { Component, inject } from '@angular/core';

import { LEARNING_SKILLS } from '../../../constants/skill-constants';
import { Skill } from '../../../models/skill';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-currently-learning',
  styleUrl: './currently-learning.scss',
  templateUrl: './currently-learning.html',
})
export class CurrentlyLearning {
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly skills: readonly Skill[] = LEARNING_SKILLS;
}
