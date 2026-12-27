import { Component, computed, inject, Signal, signal, WritableSignal } from '@angular/core';

import { PROJECTS } from '../../constants/project-constants';
import { Project } from '../../models/project';
import { LanguageService } from '../../services/language.service';
import { ProjectDetails } from './project-details/project-details';
import { ProjectTabs } from './project-tabs/project-tabs';

@Component({
  imports: [ProjectDetails, ProjectTabs],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly languageService: LanguageService = inject(LanguageService);

  protected readonly projects: readonly Project[] = PROJECTS;

  protected readonly selectedIndex: WritableSignal<number> = signal<number>(0);

  protected readonly selectedProject: Signal<Project> = computed(
    (): Project => this.projects[this.selectedIndex()],
  );
}
